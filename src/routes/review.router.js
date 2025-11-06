const {
  getAllReviews,
  getReviewById,
  getReviewsByUserId,
  getReviewsByHotelId,
  createReview,
  updateReview,
  deleteReview,
  getMyReviews,
  getHotelAverageRating,
} = require("../controllers/review.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const router = express.Router();

router
  .route("/")
  .get(getAllReviews) // 🌍 Público (listar todas las reseñas)
  .post(verifyJWT, createReview); // 🔒 Privada (usuario autenticado - crear reseña)

router
  .route("/:id")
  .get(getReviewById) // 🌍 Público (ver reseña por ID)
  .put(verifyJWT, updateReview) // 🔒 Privada (usuario autenticado - actualizar reseña)
  .delete(verifyJWT, deleteReview); // 🔒 Privada (usuario autenticado - eliminar reseña)

// Rutas específicas por usuario y hotel
router.get("/user/:userId", getReviewsByUserId); // 🌍 Público (ver reseñas de un usuario)
router.get("/hotel/:hotelId", getReviewsByHotelId); // 🌍 Público (ver reseñas de un hotel)
router.get("/hotel/:hotelId/average", getHotelAverageRating); // 🌍 Público (ver rating promedio de un hotel)

// Ruta para ver las propias reseñas del usuario autenticado
router.get("/me/reviews", verifyJWT, getMyReviews); // 🔒 Privada (usuario autenticado - ver mis reseñas)

module.exports = router;
