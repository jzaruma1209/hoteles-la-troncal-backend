const { ReviewVote, Review, User } = require("../models");
const { NotFoundError, ValidationError } = require("../utils/customErrors");

class ReviewVoteService {
  // Votar una review (marcar como útil o no útil)
  async voteReview(userId, reviewId, helpful) {
    try {
      // Verificar que la review existe
      const review = await Review.findByPk(reviewId);
      if (!review) {
        throw new NotFoundError("Review no encontrada");
      }

      // Verificar que el usuario no esté votando su propia review
      if (review.userId === userId) {
        throw new ValidationError("No puedes votar tu propia review");
      }

      // Buscar si ya existe un voto
      const existingVote = await ReviewVote.findOne({
        where: { userId, reviewId },
      });

      if (existingVote) {
        // Actualizar el voto existente
        existingVote.helpful = helpful;
        await existingVote.save();
        return {
          message: "Voto actualizado",
          vote: existingVote,
        };
      }

      // Crear nuevo voto
      const newVote = await ReviewVote.create({
        userId,
        reviewId,
        helpful,
      });

      return {
        message: "Voto registrado",
        vote: newVote,
      };
    } catch (error) {
      // Re-lanzar errores personalizados
      if (error.statusCode) throw error;
      throw new Error(`Error al votar review: ${error.message}`);
    }
  }

  // Eliminar voto de una review
  async removeVote(userId, reviewId) {
    try {
      const vote = await ReviewVote.findOne({
        where: { userId, reviewId },
      });

      if (!vote) {
        throw new NotFoundError("No has votado esta review");
      }

      await vote.destroy();
      return { message: "Voto eliminado" };
    } catch (error) {
      // Re-lanzar errores personalizados
      if (error.statusCode) throw error;
      throw new Error(`Error al eliminar voto: ${error.message}`);
    }
  }

  // Obtener estadísticas de votos de una review
  async getReviewVoteStats(reviewId) {
    try {
      const helpfulVotes = await ReviewVote.count({
        where: { reviewId, helpful: true },
      });

      const notHelpfulVotes = await ReviewVote.count({
        where: { reviewId, helpful: false },
      });

      const totalVotes = helpfulVotes + notHelpfulVotes;

      return {
        reviewId,
        helpfulVotes,
        notHelpfulVotes,
        totalVotes,
      };
    } catch (error) {
      throw new Error(
        `Error al obtener estadísticas de votos: ${error.message}`
      );
    }
  }

  // Verificar si un usuario votó una review
  async getUserVote(userId, reviewId) {
    try {
      const vote = await ReviewVote.findOne({
        where: { userId, reviewId },
      });

      return vote ? { voted: true, helpful: vote.helpful } : { voted: false };
    } catch (error) {
      throw new Error(`Error al verificar voto: ${error.message}`);
    }
  }

  // Obtener todas las reviews votadas por un usuario
  async getUserVotedReviews(userId) {
    try {
      const votes = await ReviewVote.findAll({
        where: { userId },
        include: [
          {
            model: Review,
            as: "review",
            include: [
              {
                model: User,
                as: "user",
                attributes: { exclude: ["password"] },
              },
            ],
          },
        ],
      });

      return votes;
    } catch (error) {
      throw new Error(`Error al obtener reviews votadas: ${error.message}`);
    }
  }
}

module.exports = new ReviewVoteService();
