// Sistema simple de rate limiting para login
const loginAttempts = new Map();

// Middleware para limitar intentos de login
const rateLimitLogin = (req, res, next) => {
  const { email } = req.body;
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutos
  const maxAttempts = 5;

  if (!email) {
    return next();
  }

  // Obtener intentos del email
  const attempts = loginAttempts.get(email) || {
    count: 0,
    resetTime: now + windowMs,
  };

  // Si el tiempo de reset ha pasado, reiniciar contador
  if (now > attempts.resetTime) {
    attempts.count = 0;
    attempts.resetTime = now + windowMs;
  }

  // Si se superó el límite
  if (attempts.count >= maxAttempts) {
    const timeLeft = Math.ceil((attempts.resetTime - now) / 1000 / 60);
    return res.status(429).json({
      success: false,
      message: `Demasiados intentos de login. Intente nuevamente en ${timeLeft} minutos.`,
    });
  }

  // Incrementar contador y continuar
  attempts.count++;
  loginAttempts.set(email, attempts);

  next();
};

// Función para limpiar intentos exitosos
const clearLoginAttempts = (email) => {
  if (loginAttempts.has(email)) {
    loginAttempts.delete(email);
  }
};

// Función para limpiar intentos antiguos
const cleanupOldAttempts = () => {
  const now = Date.now();
  for (const [email, attempts] of loginAttempts.entries()) {
    if (now > attempts.resetTime) {
      loginAttempts.delete(email);
    }
  }
};

// Variable para almacenar el intervalo (para poder limpiarlo en tests)
let cleanupInterval;

// Inicializar cleanup solo si no estamos en entorno de test
const startCleanupInterval = () => {
  // No iniciar intervalo en tests
  if (process.env.NODE_ENV === "test") {
    return null;
  }

  // Limpiar intervalo anterior si existe
  if (cleanupInterval) {
    clearInterval(cleanupInterval);
  }

  // Crear nuevo intervalo
  cleanupInterval = setInterval(cleanupOldAttempts, 60 * 60 * 1000); // 1 hora
  return cleanupInterval;
};

// Función para limpiar el intervalo (útil para tests)
const stopCleanupInterval = () => {
  if (cleanupInterval) {
    clearInterval(cleanupInterval);
    cleanupInterval = null;
  }
};

// Función para limpiar el Map (útil para tests)
const clearAllAttempts = () => {
  loginAttempts.clear();
};

// Inicializar el intervalo al cargar el módulo (solo en producción)
startCleanupInterval();

module.exports = {
  rateLimitLogin,
  clearLoginAttempts,
  cleanupOldAttempts,
  startCleanupInterval,
  stopCleanupInterval,
  clearAllAttempts,
};
