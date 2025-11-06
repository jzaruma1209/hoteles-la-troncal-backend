"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ReviewVote extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // ReviewVote belongs to User
      ReviewVote.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      // ReviewVote belongs to Review
      ReviewVote.belongsTo(models.Review, {
        foreignKey: "reviewId",
        as: "review",
      });
    }
  }

  ReviewVote.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      reviewId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      helpful: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: "ReviewVote",
    }
  );

  return ReviewVote;
};
