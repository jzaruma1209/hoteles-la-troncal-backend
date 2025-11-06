const roles = require("../../roles.json");

/**
 * Middleware para verificar roles específicos
 * @param {Array} allowedRoles - Array de roles permitidos ["admin", "moderator"]
 * @returns {Function} Middleware function
 */
const verifyRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      // Verificar si el usuario existe (debe venir del middleware JWT)
      if (!req.user) {
        return res.status(401).json({
          message: "Usuario no autenticado. Se requiere JWT válido.",
        });
      }

      const user = req.user;

      // Verificar si el usuario tiene un rol asignado
      if (!user.role) {
        return res.status(403).json({
          message: "Usuario sin rol asignado",
        });
      }

      // Buscar el rol del usuario en el archivo de roles
      const userRole = roles.find(
        (role) => Number(role.id) === Number(user.role)
      );

      if (!userRole) {
        return res.status(403).json({
          message: "Rol de usuario no válido",
        });
      }

      // Si no se especifican roles permitidos, permitir cualquier rol válido
      if (allowedRoles.length === 0) {
        req.userRole = userRole.role;
        return next();
      }

      // Verificar si el rol del usuario está en la lista de roles permitidos
      if (!allowedRoles.includes(userRole.role)) {
        return res.status(403).json({
          message: `Acceso denegado. Se requiere uno de los siguientes roles: ${allowedRoles.join(
            ", "
          )}`,
          userRole: userRole.role,
          requiredRoles: allowedRoles,
        });
      }

      // Agregar información del rol a la request para uso posterior
      req.userRole = userRole.role;
      next();
    } catch (error) {
      return res.status(500).json({
        message: "Error en verificación de rol",
        error: error.message,
      });
    }
  };
};

/**
 * Middleware específico para verificar rol de administrador
 */
const verifyAdmin = verifyRole(["admin"]);

/**
 * Middleware específico para verificar rol de administrador o moderador
 */
const verifyAdminOrModerator = verifyRole(["admin", "moderator"]);

/**
 * Middleware específico para verificar cualquier usuario autenticado con rol válido
 */
const verifyAnyRole = verifyRole([]);

module.exports = {
  verifyRole,
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
};
