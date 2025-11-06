const reviewService = require("../services/review.services");
const catchError = require("../utils/catchError");

// Obtener todas las reseñas
const getAllReviews = catchError(async (req, res) => {
  const { hotelId, userId } = req.query;
  const reviews = await reviewService.getAllReviews(hotelId, userId);
  return res.json(reviews);
});

// Obtener reseña por ID
const getReviewById = catchError(async (req, res) => {
  const { id } = req.params;
  const review = await reviewService.getReviewById(id);
  return res.json(review);
});

// Obtener reseñas por usuario
const getReviewsByUserId = catchError(async (req, res) => {
  const { userId } = req.params;
  const reviews = await reviewService.getReviewsByUserId(userId);
  return res.json(reviews);
});

// Obtener reseñas por hotel
const getReviewsByHotelId = catchError(async (req, res) => {
  const { hotelId } = req.params;
  const reviews = await reviewService.getReviewsByHotelId(hotelId);
  return res.json(reviews);
});

// Crear nueva reseña
const createReview = catchError(async (req, res) => {
  const reviewData = { ...req.body, userId: req.user.id };
  const newReview = await reviewService.createReview(reviewData);
  return res.status(201).json(newReview);
});

// Actualizar reseña
const updateReview = catchError(async (req, res) => {
  const { id } = req.params;
  const reviewData = req.body;
  const updatedReview = await reviewService.updateReview(id, reviewData);
  return res.json(updatedReview);
});

// Eliminar reseña
const deleteReview = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await reviewService.deleteReview(id);
  return res.json(result);
});

// Obtener mis reseñas (usuario autenticado)
const getMyReviews = catchError(async (req, res) => {
  const userId = req.user.id;
  const reviews = await reviewService.getReviewsByUserId(userId);
  return res.json(reviews);
});

// Obtener promedio de calificaciones por hotel
const getHotelAverageRating = catchError(async (req, res) => {
  const { hotelId } = req.params;
  const rating = await reviewService.getHotelAverageRating(hotelId);
  return res.json(rating);
});

module.exports = {
  getAllReviews,
  getReviewById,
  getReviewsByUserId,
  getReviewsByHotelId,
  createReview,
  updateReview,
  deleteReview,
  getMyReviews,
  getHotelAverageRating,
};
