const hotelService = require("../services/hotel.services");
const catchError = require("../utils/catchError");

// Obtener todos los hoteles
const getAllHotels = catchError(async (req, res) => {
  const hotels = await hotelService.getAllHotels();
  res.status(200).json({
    success: true,
    message: "Hoteles obtenidos correctamente",
    data: hotels,
  });
});

// Obtener hotel por ID
const getHotelById = catchError(async (req, res) => {
  const { id } = req.params;
  const hotel = await hotelService.getHotelById(id);
  res.status(200).json({
    success: true,
    message: "Hotel obtenido correctamente",
    data: hotel,
  });
});

// Crear nuevo hotel
const createHotel = catchError(async (req, res) => {
  const hotelData = req.body;
  const newHotel = await hotelService.createHotel(hotelData);
  res.status(201).json({
    success: true,
    message: "Hotel creado correctamente",
    data: newHotel,
  });
});

// Actualizar hotel
const updateHotel = catchError(async (req, res) => {
  const { id } = req.params;
  const hotelData = req.body;
  const updatedHotel = await hotelService.updateHotel(id, hotelData);
  res.status(200).json({
    success: true,
    message: "Hotel actualizado correctamente",
    data: updatedHotel,
  });
});

// Eliminar hotel
const deleteHotel = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await hotelService.deleteHotel(id);
  res.status(200).json({
    success: true,
    message: "Hotel eliminado correctamente",
    data: result,
  });
});

// Obtener hoteles por ciudad
const getHotelsByCity = catchError(async (req, res) => {
  const { cityId } = req.params;
  const hotels = await hotelService.getHotelsByCity(cityId);
  res.status(200).json({
    success: true,
    message: "Hoteles obtenidos por ciudad correctamente",
    data: hotels,
  });
});

module.exports = {
  getAllHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
  getHotelsByCity,
};
