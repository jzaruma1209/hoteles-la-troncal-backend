const { Hotel, City, Image } = require("../models");

class HotelService {
  // Obtener todos los hoteles
  async getAllHotels() {
    try {
      const hotels = await Hotel.findAll({
        include: [
          {
            model: City,
            attributes: ["id", "name", "country", "countryId"],
          },
          {
            model: Image,
            attributes: ["id", "url", "alt"],
          },
        ],
      });
      return hotels;
    } catch (error) {
      throw new Error(`Error al obtener hoteles: ${error.message}`);
    }
  }

  // Obtener hotel por ID
  async getHotelById(id) {
    try {
      const foundHotel = await Hotel.findByPk(id, {
        include: [
          {
            model: City,
            attributes: ["id", "name", "country", "countryId"],
          },
          {
            model: Image,
            attributes: ["id", "url", "alt"],
          },
        ],
      });
      if (!foundHotel) {
        throw new Error("Hotel no encontrado");
      }
      return foundHotel;
    } catch (error) {
      throw new Error(`Error al obtener hotel: ${error.message}`);
    }
  }

  // Crear nuevo hotel
  async createHotel(hotelData) {
    try {
      const { name, description, price, address, lat, lon, rating, cityId } =
        hotelData;

      // Verificar si la ciudad existe
      const city = await City.findByPk(cityId);
      if (!city) {
        throw new Error("La ciudad especificada no existe");
      }

      // Crear el hotel
      const newHotel = await Hotel.create({
        name,
        description,
        price,
        address,
        lat,
        lon,
        rating,
        cityId,
      });

      // Retornar el hotel creado con la información de la ciudad
      const hotelWithCity = await Hotel.findByPk(newHotel.id, {
        include: [
          {
            model: City,
            attributes: ["id", "name", "country", "countryId"],
          },
          {
            model: Image,
            attributes: ["id", "url", "alt"],
          },
        ],
      });

      return hotelWithCity;
    } catch (error) {
      throw new Error(`Error al crear hotel: ${error.message}`);
    }
  }

  // Actualizar hotel
  async updateHotel(id, hotelData) {
    try {
      const foundHotel = await Hotel.findByPk(id);
      if (!foundHotel) {
        throw new Error("Hotel no encontrado");
      }

      // Si se actualiza la ciudad, verificar que exista
      if (hotelData.cityId) {
        const city = await City.findByPk(hotelData.cityId);
        if (!city) {
          throw new Error("La ciudad especificada no existe");
        }
      }

      await foundHotel.update(hotelData);

      // Retornar el hotel actualizado con la información de la ciudad
      const updatedHotel = await Hotel.findByPk(id, {
        include: [
          {
            model: City,
            attributes: ["id", "name", "country", "countryId"],
          },
          {
            model: Image,
            attributes: ["id", "url", "alt"],
          },
        ],
      });

      return updatedHotel;
    } catch (error) {
      throw new Error(`Error al actualizar hotel: ${error.message}`);
    }
  }

  // Eliminar hotel
  async deleteHotel(id) {
    try {
      const foundHotel = await Hotel.findByPk(id);
      if (!foundHotel) {
        throw new Error("Hotel no encontrado");
      }

      await foundHotel.destroy();
      return { id, message: "Hotel eliminado correctamente" };
    } catch (error) {
      throw new Error(`Error al eliminar hotel: ${error.message}`);
    }
  }

  // Obtener hoteles por ciudad
  async getHotelsByCity(cityId) {
    try {
      // Verificar que la ciudad existe
      const city = await City.findByPk(cityId);
      if (!city) {
        throw new Error("La ciudad especificada no existe");
      }

      const hotels = await Hotel.findAll({
        where: { cityId },
        include: [
          {
            model: City,
            attributes: ["id", "name", "country", "countryId"],
          },
          {
            model: Image,
            attributes: ["id", "url", "alt"],
          },
        ],
      });
      return hotels;
    } catch (error) {
      throw new Error(`Error al obtener hoteles por ciudad: ${error.message}`);
    }
  }
}

module.exports = new HotelService();
