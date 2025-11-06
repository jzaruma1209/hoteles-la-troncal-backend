const {
    getAllCities,
    getCityById,
    createCity,
    updateCity,
    deleteCity,
    getCitiesByCountry,
} = require("../controllers/city.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const {
    verifyAdmin,
    verifyAdminOrModerator,
} = require("../middlewares/verifiedRole");

const routerCity = express.Router();

// Rutas públicas (cualquiera puede ver ciudades)
routerCity
    .route("/")
    .get(getAllCities) // 🌍 Público (listar ciudades)
    .post(verifyJWT, verifyAdminOrModerator, createCity); // 🔒 Privada (admin/moderator - crear ciudad)

// Ruta para obtener ciudades por país
routerCity
    .route("/country/:country")
    .get(getCitiesByCountry); // 🌍 Público (listar ciudades por país)

// Rutas para operaciones con ID específico
routerCity
    .route("/:id")
    .get(getCityById) // 🌍 Público (obtener ciudad específica)
    .put(verifyJWT, verifyAdminOrModerator, updateCity) // 🔒 Privada (admin/moderator - actualizar ciudad)
    .delete(verifyJWT, verifyAdmin, deleteCity); // 🔒 Privada (admin - eliminar ciudad)

module.exports = routerCity;