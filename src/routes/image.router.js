const {
  getAllImages,
  getImageById,
  createImage,
  updateImage,
  deleteImage,
  getImagesByHotel,
} = require("../controllers/image.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const {
  validateImageData,
  validateImageId,
} = require("../middlewares/validation.middleware");
const {
  verifyAdmin,
  verifyAdminOrModerator,
  verifyAnyRole,
} = require("../middlewares/verifiedRole");

const routerImage = express.Router();

routerImage
  .route("/")
  .get(getAllImages) // 🌍 Público (obtener todas las imágenes)
  .post(verifyJWT, verifyAdminOrModerator, validateImageData, createImage); // 🔒 Privada (admin/moderator)

// Rutas específicas deben ir antes que las rutas con parámetros
routerImage.route("/hotel/:hotelId").get(getImagesByHotel); // 🌍 Público (obtener imágenes por hotel)

routerImage
  .route("/:id")
  .get(validateImageId, getImageById) // 🌍 Público (obtener imagen por ID)
  .put(
    verifyJWT,
    verifyAdminOrModerator,
    validateImageId,
    validateImageData,
    updateImage
  ) // 🔒 Privada (admin/moderator)
  .delete(verifyJWT, verifyAdmin, validateImageId, deleteImage); // 🔒 Privada (admin)

module.exports = routerImage;
