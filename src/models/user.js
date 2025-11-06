"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // User has many Bookings
      User.hasMany(models.Booking, {
        foreignKey: "userId",
        as: "bookings",
      });

      // User has many Reviews
      User.hasMany(models.Review, {
        foreignKey: "userId",
        as: "reviews",
      });

      // User has many ReviewVotes (votos que ha dado)
      User.hasMany(models.ReviewVote, {
        foreignKey: "userId",
        as: "reviewVotes",
      });

      // N:N: User puede votar muchas Reviews
      User.belongsToMany(models.Review, {
        through: models.ReviewVote,
        foreignKey: "userId",
        otherKey: "reviewId",
        as: "votedReviews",
      });
    }
  }
  User.init(
    {
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gender: {
        type: DataTypes.ENUM("male", "female"),
        allowNull: false,
      },

      role: {
        type: DataTypes.STRING,
        defaultValue: "4", // Valor por defecto "user"
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
    }
  );
  return User;
};
