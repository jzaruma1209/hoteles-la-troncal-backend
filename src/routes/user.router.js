const {
  getAllUsers,
  createUser,
  getUserById,
  deleteUser,
  updateUser,
  loginUser,
  getProfile,
  updateProfile,
} = require("../controllers/user.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const {
  validateUserData,
  validateLoginData,
  validateUserId,
} = require("../middlewares/validation.middleware");
const { rateLimitLogin } = require("../middlewares/rateLimit.middleware");
const {
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
} = require("../middlewares/verifiedRole");

const routerUser = express.Router();

routerUser.route("/login").post(rateLimitLogin, validateLoginData, loginUser); // 🌍 Público (login)

routerUser
  .route("/")
  .get(verifyJWT, verifyAdmin, getAllUsers) // 🔒 Privada (admin)
  .post(validateUserData, createUser); // 🌍 Público (registro)

routerUser
  .route("/profile")
  .get(verifyJWT, getProfile) // 🔒 Privada (autenticado)
  .put(verifyJWT, validateUserData, updateProfile); // 🔒 Privada (autenticado)

routerUser
  .route("/:id")
  .get(verifyJWT, verifyAdminOrModerator, validateUserId, getUserById) // 🔒 Privada (admin/moderator)
  .delete(verifyJWT, verifyAdmin, validateUserId, deleteUser) // 🔒 Privada (admin)
  .put(
    verifyJWT,
    verifyAdminOrModerator,
    validateUserId,
    validateUserData,
    updateUser
  ); // 🔒 Privada (admin/moderator)

module.exports = routerUser;
