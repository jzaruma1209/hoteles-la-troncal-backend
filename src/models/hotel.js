"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Hotel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Hotel belongs to City
      Hotel.belongsTo(models.City, { foreignKey: "cityId" });

      // Hotel has many Images
      Hotel.hasMany(models.Image, { foreignKey: "hotelId" });

      // Hotel has many Bookings
      Hotel.hasMany(models.Booking, {
        foreignKey: "hotelId",
        as: "bookings",
      });

      // Hotel has many Reviews
      Hotel.hasMany(models.Review, {
        foreignKey: "hotelId",
        as: "reviews",
      });
    }
  }
  Hotel.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      lat: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      lon: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      rating: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      cityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "cities",
          key: "id",
        },
      },
    },
    {
      sequelize,
      modelName: "Hotel",
      tableName: "hotels",
    }
  );
  return Hotel;
};
