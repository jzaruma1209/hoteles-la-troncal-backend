const {
  verifyRole,
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
} = require("../middlewares/verifiedRole");

describe("Role Verification Middleware", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      user: null,
      userRole: null,
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
  });

  describe("verifyRole", () => {
    it("debería fallar si no hay usuario autenticado", () => {
      // Propósito: Verificar que la middleware rechaza cuando no hay usuario autenticado.
      const middleware = verifyRole(["admin"]);
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: "Usuario no autenticado. Se requiere JWT válido.",
      });
      expect(next).not.toHaveBeenCalled();
    });

    it("debería fallar si el usuario no tiene rol", () => {
      // Propósito: Verificar que la middleware rechaza si el usuario no tiene un rol asignado.
      req.user = { id: 1, email: "test@test.com" }; // Sin rol
      const middleware = verifyRole(["admin"]);
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        message: "Usuario sin rol asignado",
      });
      expect(next).not.toHaveBeenCalled();
    });

    it("debería fallar si el rol del usuario no es válido", () => {
      // Propósito: Asegurar que un rol inexistente se considera inválido y se rechaza.
      req.user = { id: 1, email: "test@test.com", role: "999" }; // Rol inexistente
      const middleware = verifyRole(["admin"]);
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        message: "Rol de usuario no válido",
      });
      expect(next).not.toHaveBeenCalled();
    });

    it("debería pasar si el usuario tiene el rol correcto", () => {
      // Propósito: Comprobar que el middleware permite el acceso cuando el usuario tiene el rol requerido.
      req.user = { id: 1, email: "admin@test.com", role: "1" }; // Admin role
      const middleware = verifyRole(["admin"]);
      middleware(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("admin");
    });

    it("debería fallar si el usuario no tiene el rol requerido", () => {
      // Propósito: Asegurar que se rechaza a usuarios que no tienen el rol requerido.
      req.user = { id: 1, email: "user@test.com", role: "4" }; // User role
      const middleware = verifyRole(["admin"]);
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        message:
          "Acceso denegado. Se requiere uno de los siguientes roles: admin",
        userRole: "user",
        requiredRoles: ["admin"],
      });
      expect(next).not.toHaveBeenCalled();
    });

    it("debería permitir múltiples roles", () => {
      // Propósito: Verificar que el middleware acepta múltiples roles permitidos.
      req.user = { id: 1, email: "mod@test.com", role: "2" }; // Moderator role
      const middleware = verifyRole(["admin", "moderator"]);
      middleware(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("moderator");
    });
  });

  describe("verifyAdmin", () => {
    it("debería permitir solo administradores", () => {
      // Propósito: Asegurar que solo los administradores pasan el middleware `verifyAdmin`.
      req.user = { id: 1, email: "admin@test.com", role: "1" }; // Admin role
      verifyAdmin(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("admin");
    });

    it("debería rechazar usuarios normales", () => {
      // Propósito: Comprobar que usuarios normales son rechazados por `verifyAdmin`.
      req.user = { id: 1, email: "user@test.com", role: "4" }; // User role
      verifyAdmin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe("verifyAdminOrModerator", () => {
    it("debería permitir administradores", () => {
      // Propósito: `verifyAdminOrModerator` debe permitir administradores.
      req.user = { id: 1, email: "admin@test.com", role: "1" }; // Admin role
      verifyAdminOrModerator(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("admin");
    });

    it("debería permitir moderadores", () => {
      // Propósito: `verifyAdminOrModerator` debe permitir moderadores.
      req.user = { id: 1, email: "mod@test.com", role: "2" }; // Moderator role
      verifyAdminOrModerator(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("moderator");
    });

    it("debería rechazar usuarios normales", () => {
      // Propósito: `verifyAdminOrModerator` debe rechazar usuarios sin rol admin/moderator.
      req.user = { id: 1, email: "user@test.com", role: "4" }; // User role
      verifyAdminOrModerator(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe("verifyAnyRole", () => {
    it("debería permitir cualquier usuario con rol válido", () => {
      // Propósito: `verifyAnyRole` debe permitir cualquier usuario que tenga un rol válido.
      req.user = { id: 1, email: "user@test.com", role: "4" }; // User role
      verifyAnyRole(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("user");
    });

    it("debería permitir invitados", () => {
      // Propósito: `verifyAnyRole` también debe aceptar el rol 'guest'.
      req.user = { id: 1, email: "guest@test.com", role: "3" }; // Guest role
      verifyAnyRole(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.userRole).toBe("guest");
    });
  });
});
