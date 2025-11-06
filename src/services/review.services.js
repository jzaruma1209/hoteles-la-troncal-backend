const { Review, User, Hotel } = require("../models");

class ReviewService {
  // Obtener todas las reseñas
  async getAllReviews(hotelId, userId) {
    const whereClause = {};
    if (hotelId) whereClause.hotelId = hotelId;
    if (userId) whereClause.userId = userId;

    try {
      const reviews = await Review.findAll({
        where: whereClause,
        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      return reviews;
    } catch (error) {
      throw new Error(`Error al obtener reseñas: ${error.message}`);
    }
  }

  // Obtener reseña por ID
  async getReviewById(id) {
    try {
      const foundReview = await Review.findByPk(id, {
        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      if (!foundReview) {
        throw new Error("Reseña no encontrada");
      }
      return foundReview;
    } catch (error) {
      throw new Error(`Error al obtener reseña: ${error.message}`);
    }
  }

  // Obtener reseñas por usuario
  async getReviewsByUserId(userId) {
    try {
      const reviews = await Review.findAll({
        where: { userId },
        include: [
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      return reviews;
    } catch (error) {
      throw new Error(`Error al obtener reseñas del usuario: ${error.message}`);
    }
  }

  // Obtener reseñas por hotel
  async getReviewsByHotelId(hotelId) {
    try {
      const reviews = await Review.findAll({
        where: { hotelId },
        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
        ],
      });
      return reviews;
    } catch (error) {
      throw new Error(`Error al obtener reseñas del hotel: ${error.message}`);
    }
  }

  // Crear nueva reseña
  async createReview(reviewData) {
    try {
      const { userId, hotelId, rating, comment } = reviewData;

      // Validar rating
      if (rating < 1 || rating > 5) {
        throw new Error("La calificación debe estar entre 1 y 5");
      }

      // Verificar que el usuario no haya reseñado ya este hotel
      const existingReview = await Review.findOne({
        where: { userId, hotelId },
      });

      if (existingReview) {
        throw new Error("Ya has reseñado este hotel");
      }

      // Crear reseña
      const newReview = await Review.create({
        userId,
        hotelId,
        rating,
        comment: comment || null,
      });

      // Retornar con relaciones incluidas
      const reviewWithRelations = await this.getReviewById(newReview.id);
      return reviewWithRelations;
    } catch (error) {
      throw new Error(`Error al crear reseña: ${error.message}`);
    }
  }

  // Actualizar reseña
  async updateReview(id, reviewData) {
    try {
      const foundReview = await Review.findByPk(id);
      if (!foundReview) {
        throw new Error("Reseña no encontrada");
      }

      // Validar rating si se está actualizando
      if (
        reviewData.rating &&
        (reviewData.rating < 1 || reviewData.rating > 5)
      ) {
        throw new Error("La calificación debe estar entre 1 y 5");
      }

      await foundReview.update(reviewData);

      // Retornar con relaciones incluidas
      const updatedReview = await this.getReviewById(id);
      return updatedReview;
    } catch (error) {
      throw new Error(`Error al actualizar reseña: ${error.message}`);
    }
  }

  // Eliminar reseña
  async deleteReview(id) {
    try {
      const foundReview = await Review.findByPk(id);
      if (!foundReview) {
        throw new Error("Reseña no encontrada");
      }

      await foundReview.destroy();
      return { message: "Reseña eliminada exitosamente" };
    } catch (error) {
      throw new Error(`Error al eliminar reseña: ${error.message}`);
    }
  }

  // Obtener promedio de calificaciones por hotel
  async getHotelAverageRating(hotelId) {
    try {
      const reviews = await Review.findAll({
        where: { hotelId },
        attributes: ["rating"],
      });

      if (reviews.length === 0) {
        return { average: 0, total: 0 };
      }

      const total = reviews.length;
      const sum = reviews.reduce(
        (acc, review) => acc + parseFloat(review.rating),
        0
      );
      const average = (sum / total).toFixed(2);

      return { average: parseFloat(average), total };
    } catch (error) {
      throw new Error(
        `Error al obtener promedio de calificaciones: ${error.message}`
      );
    }
  }
}

module.exports = new ReviewService();
