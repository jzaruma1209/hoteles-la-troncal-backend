const {
  rateLimitLogin,
  clearAllAttempts,
} = require("../middlewares/rateLimit.middleware");
const {
  validateUserData,
  validateLoginData,
  validateUserId,
} = require("../middlewares/validation.middleware");
const { verifyRole, verifyAdmin } = require("../middlewares/verifiedRole");

describe("Middlewares - Unit Tests (Sin HTTP)", () => {
  describe("Rate Limiting Middleware", () => {
    let req, res, next;

    beforeEach(() => {
      req = { body: { email: "test@example.com" } };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      next = jest.fn();

      // Limpiar intentos antes de cada test
      clearAllAttempts();
    });

    afterEach(() => {
      // Limpiar intentos después de cada test
      clearAllAttempts();
    });

    it("debería permitir primer intento de login", () => {
      // Propósito: El primer intento de login debe pasar sin ser bloqueado.
      rateLimitLogin(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería continuar sin email en el body", () => {
      // Propósito: Si no se proporciona email en el body, el middleware debe continuar sin bloquear.
      req.body = {};
      rateLimitLogin(req, res, next);

      expect(next).toHaveBeenCalled();
    });

    it("debería bloquear después de 5 intentos", () => {
      const email = "spammer@test.com";
      req.body.email = email;

      // Hacer 5 intentos
      for (let i = 0; i < 5; i++) {
        rateLimitLogin(req, res, next);
      }

      // Reset mocks para el 6to intento
      res.status.mockClear();
      res.json.mockClear();
      next.mockClear();

      // Propósito: Asegurar que después de 5 intentos el sexto es bloqueado con 429.
      // El 6to intento debería ser bloqueado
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
  });

  describe("Validation Middleware", () => {
    let req, res, next;

    beforeEach(() => {
      req = { body: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      next = jest.fn();
    });

    it("debería fallar con email inválido", () => {
      // Propósito: Validar que datos de usuario con email inválido provocan un 400.
      req.body = {
        firstName: "Juan",
        lastName: "Pérez",
        email: "invalid-email",
        password: "123456",
        gender: "male",
      };

      validateUserData(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: expect.stringContaining("email"),
        })
      );
      expect(next).not.toHaveBeenCalled();
    });

    it("debería pasar con datos válidos", () => {
      // Propósito: Verificar que datos válidos pasan la validación del middleware.
      req.body = {
        firstName: "Juan",
        lastName: "Pérez",
        email: "juan@example.com",
        password: "123456",
        gender: "male",
      };
      req.method = "POST";
      req.path = "/";

      validateUserData(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería fallar con datos faltantes", () => {
      // Propósito: Detectar cuando faltan campos obligatorios y devolver 400.
      req.body = {
        firstName: "Juan",
        // Faltan campos requeridos
      };
      req.method = "POST";
      req.path = "/";

      validateUserData(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).not.toHaveBeenCalled();
    });

    it("debería validar datos de login correctamente", () => {
      // Propósito: Asegurar que datos de login válidos permiten continuar.
      req.body = {
        email: "test@example.com",
        password: "123456",
      };

      validateLoginData(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería fallar login sin email", () => {
      // Propósito: Verificar que falta email en login produce 400.
      req.body = {
        password: "123456",
      };

      validateLoginData(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).not.toHaveBeenCalled();
    });

    it("debería validar ID de usuario", () => {
      // Propósito: Asegurar que un ID numérico válido pasa la validación.
      req.params = { id: "123" };

      validateUserId(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("debería fallar con ID inválido", () => {
      // Propósito: Detectar IDs inválidos (no numéricos) y devolver 400.
      req.params = { id: "invalid" };

      validateUserId(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe("Role Verification Middleware", () => {
    let req, res, next;

    beforeEach(() => {
      req = { user: null };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      next = jest.fn();
    });

    it("debería fallar si no hay usuario", () => {
      // Propósito: `verifyAdmin` debe rechazar si no hay usuario autenticado.
      verifyAdmin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(next).not.toHaveBeenCalled();
    });

    it("debería permitir acceso a admin", () => {
      // Propósito: `verifyAdmin` debe permitir a usuarios con rol admin.
      req.user = { id: 1, role: "1" }; // Admin role

      verifyAdmin(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("admin");
    });

    it("debería rechazar usuario normal", () => {
      // Propósito: `verifyAdmin` debe rechazar usuarios sin rol admin.
      req.user = { id: 2, role: "4" }; // User role

      verifyAdmin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });
  });
});
