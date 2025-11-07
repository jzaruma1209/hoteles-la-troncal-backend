require("dotenv").config();
require("pg");
require("pg-hstore");

const { Sequelize } = require("sequelize");

// Obtener la URL de la base de datos según el entorno
const NODE_ENV = process.env.NODE_ENV || "development";
const databaseUrl = process.env.DATABASE_URL;

// Configurar opciones de Sequelize
const sequelizeOptions = {
  dialect: "postgres",
  logging: false, // Desactivado para evitar logs en tests y development
};

// Agregar SSL para producción (Vercel/Neon)
if (NODE_ENV === "production") {
  sequelizeOptions.dialectOptions = {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  };
}

// Crear instancia de Sequelize
const sequelize = new Sequelize(databaseUrl, sequelizeOptions);

module.exports = sequelize;
