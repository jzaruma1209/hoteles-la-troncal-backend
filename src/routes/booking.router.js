const {
  getAllBookings,
  getBookingById,
  getBookingsByUserId,
  getBookingsByHotelId,
  createBooking,
  updateBooking,
  deleteBooking,
  getMyBookings,
} = require("../controllers/booking.controllers");
const express = require("express");
const { verifyJWT } = require("../middlewares/auth.middleware");
const router = express.Router();

router
  .route("/")
  .get(getAllBookings) // 🌍 Público (listar todas las reservas)
  .post(verifyJWT, createBooking); // 🔒 Privada (usuario autenticado - crear reserva)

router
  .route("/:id")
  .get(getBookingById) // 🌍 Público (ver reserva por ID)
  .put(verifyJWT, updateBooking) // 🔒 Privada (usuario autenticado - actualizar reserva)
  .delete(verifyJWT, deleteBooking); // 🔒 Privada (usuario autenticado - eliminar reserva)

// Rutas específicas por usuario y hotel
router.get("/user/:userId", getBookingsByUserId); // 🌍 Público (ver reservas de un usuario)
router.get("/hotel/:hotelId", getBookingsByHotelId); // 🌍 Público (ver reservas de un hotel)

// Ruta para ver las propias reservas del usuario autenticado
router.get("/me/bookings", verifyJWT, getMyBookings); // 🔒 Privada (usuario autenticado - ver mis reservas)

module.exports = router;
