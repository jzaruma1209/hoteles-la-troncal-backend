const reviewVoteService = require("../services/review-vote.services");
const catchError = require("../utils/catchError");

// Votar una review
const voteReview = catchError(async (req, res) => {
  const { reviewId } = req.params;
  const { helpful } = req.body; // true = útil, false = no útil
  const userId = req.user.id;

  const result = await reviewVoteService.voteReview(
    userId,
    parseInt(reviewId),
    helpful
  );
  return res.status(200).json(result);
});

// Eliminar voto
const removeVote = catchError(async (req, res) => {
  const { reviewId } = req.params;
  const userId = req.user.id;

  const result = await reviewVoteService.removeVote(userId, parseInt(reviewId));
  return res.status(200).json(result);
});

// Obtener estadísticas de votos de una review
const getReviewVoteStats = catchError(async (req, res) => {
  const { reviewId } = req.params;

  const stats = await reviewVoteService.getReviewVoteStats(parseInt(reviewId));
  return res.json(stats);
});

// Verificar si el usuario actual votó una review
const getUserVote = catchError(async (req, res) => {
  const { reviewId } = req.params;
  const userId = req.user.id;

  const vote = await reviewVoteService.getUserVote(userId, parseInt(reviewId));
  return res.json(vote);
});

// Obtener todas las reviews votadas por el usuario actual
const getMyVotedReviews = catchError(async (req, res) => {
  const userId = req.user.id;

  const votes = await reviewVoteService.getUserVotedReviews(userId);
  return res.json(votes);
});

module.exports = {
  voteReview,
  removeVote,
  getReviewVoteStats,
  getUserVote,
  getMyVotedReviews,
};
