const {
  rateLimitLogin,
  clearLoginAttempts,
  cleanupOldAttempts,
  startCleanupInterval,
  stopCleanupInterval,
  clearAllAttempts,
} = require("../middlewares/rateLimit.middleware");

describe("Rate Limiting Middleware con Timers", () => {
  let req, res, next;

  beforeEach(() => {
    // Configurar fake timers para cada test
    jest.useFakeTimers();

    // Limpiar todos los intentos antes de cada test
    clearAllAttempts();

    // Mock objects para request/response
    req = {
      body: { email: "test@example.com" },
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
  });

  afterEach(() => {
    // Limpiar timers después de cada test
    jest.clearAllTimers();
    jest.useRealTimers();

    // Parar cualquier intervalo
    stopCleanupInterval();
    clearAllAttempts();
  });

  describe("Funcionalidad básica de rate limiting", () => {
    it("debería permitir los primeros intentos", () => {
      // Propósito: Asegurar que los primeros intentos de login no son bloqueados por el rate limiter.
      rateLimitLogin(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería bloquear después de 5 intentos", () => {
      // Hacer 5 intentos
      for (let i = 0; i < 5; i++) {
        rateLimitLogin(req, res, next);
      }

      // El 6to intento debería ser bloqueado
      next.mockClear();
      rateLimitLogin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(429);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          message: expect.stringContaining("Demasiados intentos"),
        })
      );
      expect(next).not.toHaveBeenCalled();
    });

    it("debería resetear después del tiempo límite usando fake timers", () => {
      // Hacer 5 intentos para alcanzar el límite
      for (let i = 0; i < 5; i++) {
        rateLimitLogin(req, res, next);
      }

      // Verificar que está bloqueado
      next.mockClear();
      rateLimitLogin(req, res, next);
      expect(res.status).toHaveBeenCalledWith(429);

      // Avanzar el tiempo 16 minutos (más que la ventana de 15 minutos)
      jest.advanceTimersByTime(16 * 60 * 1000);

      // Ahora debería permitir nuevos intentos
      res.status.mockClear();
      res.json.mockClear();
      next.mockClear();

      rateLimitLogin(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería limpiar intentos exitosos", () => {
      // Propósito: Verificar que los intentos exitosos se limpian y permiten nuevos intentos.
      // Hacer algunos intentos
      for (let i = 0; i < 3; i++) {
        rateLimitLogin(req, res, next);
      }

      // Limpiar intentos exitosos
      clearLoginAttempts("test@example.com");

      // Debería permitir nuevos intentos sin restricción
      next.mockClear();
      for (let i = 0; i < 5; i++) {
        rateLimitLogin(req, res, next);
        expect(next).toHaveBeenCalled();
        next.mockClear();
      }
    });
  });

  describe("Cleanup de intentos antiguos", () => {
    it("debería limpiar intentos antiguos manualmente", () => {
      // Propósito: Simular el paso del tiempo y comprobar que la limpieza manual elimina intentos antiguos.
      // Hacer algunos intentos
      for (let i = 0; i < 3; i++) {
        rateLimitLogin(req, res, next);
      }

      // Avanzar tiempo más allá de la ventana
      jest.advanceTimersByTime(16 * 60 * 1000);

      // Ejecutar cleanup manual
      cleanupOldAttempts();

      // Los intentos deberían haberse limpiado
      next.mockClear();
      rateLimitLogin(req, res, next);
      expect(next).toHaveBeenCalled();
    });

    it("no debería crear intervalos en entorno de test", () => {
      // Propósito: Asegurar que en modo test no se inician intervalos automáticos que dejarían handles abiertos.
      // Verificar que NODE_ENV está configurado como test
      expect(process.env.NODE_ENV).toBe("test");

      // Iniciar intervalo debería retornar null en test
      const interval = startCleanupInterval();
      expect(interval).toBeNull();
    });
  });

  describe("Gestión de memoria", () => {
    it("debería limpiar todos los intentos", () => {
      // Propósito: Verificar que la función `clearAllAttempts` elimina todos los registros de intentos.
      // Agregar varios intentos
      const emails = ["test1@test.com", "test2@test.com", "test3@test.com"];

      emails.forEach((email) => {
        req.body.email = email;
        rateLimitLogin(req, res, next);
      });

      // Limpiar todos
      clearAllAttempts();

      // Verificar que todos se limpiaron
      emails.forEach((email) => {
        req.body.email = email;
        next.mockClear();
        rateLimitLogin(req, res, next);
        expect(next).toHaveBeenCalled();
      });
    });
  });
});
