"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Image extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Image.belongsTo(models.Hotel, { foreignKey: "hotelId" });
    }
  }
  Image.init(
    {
      url: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      alt: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      hotelId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "hotels",
          key: "id",
        },
      },
    },
    {
      sequelize,
      modelName: "Image",
      tableName: "images",
    }
  );
  return Image;
};
