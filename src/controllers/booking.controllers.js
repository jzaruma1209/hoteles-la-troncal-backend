const bookingService = require("../services/booking.services");
const catchError = require("../utils/catchError");

// Obtener todas las reservas
const getAllBookings = catchError(async (req, res) => {
  const { hotelId } = req.query;
  const bookings = await bookingService.getAllBookings(hotelId);
  return res.json(bookings);
});

// Obtener reserva por ID
const getBookingById = catchError(async (req, res) => {
  const { id } = req.params;
  const booking = await bookingService.getBookingById(id);
  return res.json(booking);
});

// Obtener reservas por usuario
const getBookingsByUserId = catchError(async (req, res) => {
  const { userId } = req.params;
  const bookings = await bookingService.getBookingsByUserId(userId);
  return res.json(bookings);
});

// Obtener reservas por hotel
const getBookingsByHotelId = catchError(async (req, res) => {
  const { hotelId } = req.params;
  const bookings = await bookingService.getBookingsByHotelId(hotelId);
  return res.json(bookings);
});

// Crear nueva reserva
const createBooking = catchError(async (req, res) => {
  const bookingData = { ...req.body, userId: req.user.id };
  const newBooking = await bookingService.createBooking(bookingData);
  return res.status(201).json(newBooking);
});

// Actualizar reserva
const updateBooking = catchError(async (req, res) => {
  const { id } = req.params;
  const bookingData = req.body;
  const updatedBooking = await bookingService.updateBooking(id, bookingData);
  return res.json(updatedBooking);
});

// Eliminar reserva
const deleteBooking = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await bookingService.deleteBooking(id);
  return res.json(result);
});

// Obtener mis reservas (usuario autenticado)
const getMyBookings = catchError(async (req, res) => {
  const userId = req.user.id;
  const bookings = await bookingService.getBookingsByUserId(userId);
  return res.json(bookings);
});

module.exports = {
  getAllBookings,
  getBookingById,
  getBookingsByUserId,
  getBookingsByHotelId,
  createBooking,
  updateBooking,
  deleteBooking,
  getMyBookings,
};
