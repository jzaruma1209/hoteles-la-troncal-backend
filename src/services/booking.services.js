const { where } = require("sequelize");
const { Booking, User, Hotel } = require("../models");

class BookingService {
  // Obtener todas las reservas
  async getAllBookings(hotelId) {
    const whereClause = hotelId ? { hotelId } : {};
    try {
      const bookings = await Booking.findAll({
        where: whereClause,

        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      return bookings;
    } catch (error) {
      throw new Error(`Error al obtener reservas: ${error.message}`);
    }
  }

  // Obtener reserva por ID
  async getBookingById(id) {
    try {
      const foundBooking = await Booking.findByPk(id, {
        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      if (!foundBooking) {
        throw new Error("Reserva no encontrada");
      }
      return foundBooking;
    } catch (error) {
      throw new Error(`Error al obtener reserva: ${error.message}`);
    }
  }

  // Obtener reservas por usuario
  async getBookingsByUserId(userId) {
    try {
      const bookings = await Booking.findAll({
        where: { userId },
        include: [
          {
            model: Hotel,
            as: "hotel",
          },
        ],
      });
      return bookings;
    } catch (error) {
      throw new Error(
        `Error al obtener reservas del usuario: ${error.message}`
      );
    }
  }

  // Obtener reservas por hotel
  async getBookingsByHotelId(hotelId) {
    try {
      const bookings = await Booking.findAll({
        where: { hotelId },
        include: [
          {
            model: User,
            as: "user",
            attributes: { exclude: ["password"] },
          },
        ],
      });
      return bookings;
    } catch (error) {
      throw new Error(`Error al obtener reservas del hotel: ${error.message}`);
    }
  }

  // Crear nueva reserva
  async createBooking(bookingData) {
    try {
      const { userId, hotelId, checkIn, checkOut, totalPrice, status } =
        bookingData;

      // Validar que las fechas sean válidas
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      if (checkInDate >= checkOutDate) {
        throw new Error(
          "La fecha de entrada debe ser anterior a la fecha de salida"
        );
      }

      if (checkInDate < new Date()) {
        throw new Error("La fecha de entrada no puede ser anterior a hoy");
      }

      // Crear reserva
      const newBooking = await Booking.create({
        userId,
        hotelId,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        totalPrice,
        status: status || "pending",
      });

      // Retornar con relaciones incluidas
      const bookingWithRelations = await this.getBookingById(newBooking.id);
      return bookingWithRelations;
    } catch (error) {
      throw new Error(`Error al crear reserva: ${error.message}`);
    }
  }

  // Actualizar reserva
  async updateBooking(id, bookingData) {
    try {
      const foundBooking = await Booking.findByPk(id);
      if (!foundBooking) {
        throw new Error("Reserva no encontrada");
      }

      // Validar fechas si se están actualizando
      if (bookingData.checkIn || bookingData.checkOut) {
        const checkInDate = new Date(
          bookingData.checkIn || foundBooking.checkIn
        );
        const checkOutDate = new Date(
          bookingData.checkOut || foundBooking.checkOut
        );

        if (checkInDate >= checkOutDate) {
          throw new Error(
            "La fecha de entrada debe ser anterior a la fecha de salida"
          );
        }
      }

      await foundBooking.update(bookingData);

      // Retornar con relaciones incluidas
      const updatedBooking = await this.getBookingById(id);
      return updatedBooking;
    } catch (error) {
      throw new Error(`Error al actualizar reserva: ${error.message}`);
    }
  }

  // Eliminar reserva
  async deleteBooking(id) {
    try {
      const foundBooking = await Booking.findByPk(id);
      if (!foundBooking) {
        throw new Error("Reserva no encontrada");
      }

      await foundBooking.destroy();
      return { message: "Reserva eliminada exitosamente" };
    } catch (error) {
      throw new Error(`Error al eliminar reserva: ${error.message}`);
    }
  }
}

module.exports = new BookingService();
