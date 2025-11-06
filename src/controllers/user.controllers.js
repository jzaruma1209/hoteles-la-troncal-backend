const userService = require("../services/user.services");
const catchError = require("../utils/catchError");
const { clearLoginAttempts } = require("../middlewares/rateLimit.middleware");

// Obtener todos los usuarios
const getAllUsers = catchError(async (req, res) => {
  const users = await userService.getAllUsers();
  res.status(200).json({
    success: true,
    message: "Usuarios obtenidos correctamente",
    data: users,
  });
});

// Obtener usuario por ID
const getUserById = catchError(async (req, res) => {
  const { id } = req.params;
  const user = await userService.getUserById(id);
  res.status(200).json({
    success: true,
    message: "Usuario obtenido correctamente",
    data: user,
  });
});

// Crear nuevo usuario (registro)
const createUser = catchError(async (req, res) => {
  const userData = req.body;
  const newUser = await userService.createUser(userData);
  res.status(201).json({
    success: true,
    message: "Usuario creado correctamente",
    data: newUser,
  });
});// Actualizar usuario
const updateUser = catchError(async (req, res) => {
  const { id } = req.params;
  const userData = req.body;
  const updatedUser = await userService.updateUser(id, userData);
  res.status(200).json({
    success: true,
    message: "Usuario actualizado correctamente",
    data: updatedUser,
  });
});

// Eliminar usuario
const deleteUser = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await userService.deleteUser(id);
  res.status(200).json({
    success: true,
    message: result.message,
  });
});

// Login de usuario
const loginUser = catchError(async (req, res) => {
  const { email, password } = req.body;
  const loginResult = await userService.loginUser(email, password);
  clearLoginAttempts(email);
  res.status(200).json({
    success: true,
    message: "Login exitoso",
    data: loginResult,
  });
});

// Obtener perfil del usuario autenticado
const getProfile = catchError(async (req, res) => {
  // El usuario viene del middleware verifyJWT
  res.status(200).json({
    success: true,
    message: "Perfil obtenido correctamente",
    data: req.user,
  });
});

// Actualizar perfil del usuario autenticado
const updateProfile = catchError(async (req, res) => {
  const userId = req.user.id;
  const userData = req.body;
  const updatedUser = await userService.updateUser(userId, userData);
  res.status(200).json({
    success: true,
    message: "Perfil actualizado correctamente",
    data: updatedUser,
  });
});

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  getProfile,
  updateProfile,
};
