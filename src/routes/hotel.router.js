const {
  getAllHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
  getHotelsByCity,
} = require("../controllers/hotel.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const {
  validateHotelData,
  validateHotelId,
} = require("../middlewares/validation.middleware");
const {
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
} = require("../middlewares/verifiedRole");

const routerHotel = express.Router();

routerHotel
  .route("/")
  .get(getAllHotels) // 🌍 Público (obtener todos los hoteles)
  .post(verifyJWT, verifyAdminOrModerator, validateHotelData, createHotel); // 🔒 Privada (admin/moderator)

// Rutas específicas deben ir antes que las rutas con parámetros
routerHotel.route("/city/:cityId").get(getHotelsByCity); // 🌍 Público (obtener hoteles por ciudad)

routerHotel
  .route("/:id")
  .get(validateHotelId, getHotelById) // 🌍 Público (obtener hotel por ID)
  .put(
    verifyJWT,
    verifyAdminOrModerator,
    validateHotelId,
    validateHotelData,
    updateHotel
  ) // 🔒 Privada (admin/moderator)
  .delete(verifyJWT, verifyAdmin, validateHotelId, deleteHotel); // 🔒 Privada (admin)

module.exports = routerHotel;
