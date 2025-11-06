require("dotenv").config();

// Configuración de timeout para tests
jest.setTimeout(30000);

// Configuración para base de datos de testing
process.env.NODE_ENV = "test";

// Configuración para evitar open handles de setInterval
beforeAll(() => {
  // Usar fake timers para evitar intervalos reales
  jest.useFakeTimers();
});

afterAll(() => {
  // Limpiar todos los timers y restaurar los reales
  jest.clearAllTimers();
  jest.useRealTimers();

  // Limpiar cualquier intervalo del rate limiter
  const {
    stopCleanupInterval,
    clearAllAttempts,
  } = require("../middlewares/rateLimit.middleware");
  stopCleanupInterval();
  clearAllAttempts();
});
