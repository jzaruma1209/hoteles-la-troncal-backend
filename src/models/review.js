"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Review extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Review belongs to User (autor de la review)
      Review.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      // Review belongs to Hotel
      Review.belongsTo(models.Hotel, {
        foreignKey: "hotelId",
        as: "hotel",
      });

      // Review has many votes (1:N)
      Review.hasMany(models.ReviewVote, {
        foreignKey: "reviewId",
        as: "votes",
      });

      // N:N: Review puede ser votada por muchos Users
      Review.belongsToMany(models.User, {
        through: models.ReviewVote,
        foreignKey: "reviewId",
        otherKey: "userId",
        as: "voters",
      });
    }
  }
  Review.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      hotelId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      rating: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: false,
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "Review",
    }
  );
  return Review;
};
