const {
  voteReview,
  removeVote,
  getReviewVoteStats,
  getUserVote,
  getMyVotedReviews,
} = require("../controllers/review-vote.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const router = express.Router();

// Rutas para votos de reviews
router.post("/:reviewId/vote", verifyJWT, voteReview); // 🔒 Votar una review
router.delete("/:reviewId/vote", verifyJWT, removeVote); // 🔒 Eliminar voto
router.get("/:reviewId/stats", getReviewVoteStats); // 🌍 Ver estadísticas de votos
router.get("/:reviewId/my-vote", verifyJWT, getUserVote); // 🔒 Ver mi voto en una review
router.get("/my-votes", verifyJWT, getMyVotedReviews); // 🔒 Ver todas mis reviews votadas

module.exports = router;
