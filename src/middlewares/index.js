// Exportar todos los middlewares desde un solo lugar
const { verifyJWT } = require("./auth.middleware");
const {
  validateUserData,
  validateLoginData,
  validateUserId,
} = require("./validation.middleware");
const {
  rateLimitLogin,
  clearLoginAttempts,
} = require("./rateLimit.middleware");
const {
  verifyRole,
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
} = require("./verifiedRole");

module.exports = {
  // Autenticación
  verifyJWT,

  // Validaciones
  validateUserData,
  validateLoginData,
  validateUserId,

  // Rate Limiting
  rateLimitLogin,
  clearLoginAttempts,

  // Autorización por roles
  verifyRole,
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
};
