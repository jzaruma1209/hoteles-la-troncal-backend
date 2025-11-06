const cityService = require("../services/city.services");
const catchError = require("../utils/catchError");

// Obtener todas las ciudades
const getAllCities = catchError(async (req, res) => {
  const cities = await cityService.getAllCities();
  res.status(200).json({
    success: true,
    message: "Ciudades obtenidas correctamente",
    data: cities,
  });
});

// Obtener ciudad por ID
const getCityById = catchError(async (req, res) => {
  const { id } = req.params;
  const city = await cityService.getCityById(id);
  res.status(200).json({
    success: true,
    message: "Ciudad obtenida correctamente",
    data: city,
  });
});

// Crear nueva ciudad
const createCity = catchError(async (req, res) => {
  const cityData = req.body;
  const newCity = await cityService.createCity(cityData);
  res.status(201).json({
    data: newCity,
  });
});

// Actualizar ciudad
const updateCity = catchError(async (req, res) => {
  const { id } = req.params;
  const cityData = req.body;
  const updatedCity = await cityService.updateCity(id, cityData);
  res.status(200).json({
    success: true,
    message: "Ciudad actualizada correctamente",
    data: updatedCity,
  });
});

// Eliminar ciudad
const deleteCity = catchError(async (req, res) => {
  const { id } = req.params;
  await cityService.deleteCity(id);
  res.status(204).send();
});

// Obtener ciudades por país
const getCitiesByCountry = catchError(async (req, res) => {
  const { country } = req.params;
  const cities = await cityService.getCitiesByCountry(country);
  res.status(200).json({
    success: true,
    message: `Ciudades de ${country} obtenidas correctamente`,
    data: cities,
  });
});

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
  getCitiesByCountry,
};
