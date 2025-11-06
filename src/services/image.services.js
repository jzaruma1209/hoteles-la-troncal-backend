const { Image, Hotel } = require("../models");

class ImageService {
  // Obtener todas las imágenes
  async getAllImages() {
    try {
      const images = await Image.findAll({
        include: [
          {
            model: Hotel,
            attributes: ["id", "name"],
          },
        ],
      });
      return images;
    } catch (error) {
      throw new Error(`Error al obtener imágenes: ${error.message}`);
    }
  }

  // Obtener imagen por ID
  async getImageById(id) {
    try {
      const foundImage = await Image.findByPk(id, {
        include: [
          {
            model: Hotel,
            attributes: ["id", "name"],
          },
        ],
      });
      if (!foundImage) {
        throw new Error("Imagen no encontrada");
      }
      return foundImage;
    } catch (error) {
      throw new Error(`Error al obtener imagen: ${error.message}`);
    }
  }

  // Crear nueva imagen
  async createImage(imageData) {
    try {
      const { url, alt, hotelId } = imageData;

      // Verificar si el hotel existe
      const hotel = await Hotel.findByPk(hotelId);
      if (!hotel) {
        throw new Error("El hotel especificado no existe");
      }

      // Crear la imagen
      const newImage = await Image.create({
        url,
        alt,
        hotelId,
      });

      // Retornar la imagen creada con la información del hotel
      const imageWithHotel = await Image.findByPk(newImage.id, {
        include: [
          {
            model: Hotel,
            attributes: ["id", "name"],
          },
        ],
      });

      return imageWithHotel;
    } catch (error) {
      throw new Error(`Error al crear imagen: ${error.message}`);
    }
  }

  // Actualizar imagen
  async updateImage(id, imageData) {
    try {
      const foundImage = await Image.findByPk(id);
      if (!foundImage) {
        throw new Error("Imagen no encontrada");
      }

      // Si se actualiza el hotel, verificar que exista
      if (imageData.hotelId) {
        const hotel = await Hotel.findByPk(imageData.hotelId);
        if (!hotel) {
          throw new Error("El hotel especificado no existe");
        }
      }

      await foundImage.update(imageData);

      // Retornar la imagen actualizada con la información del hotel
      const updatedImage = await Image.findByPk(id, {
        include: [
          {
            model: Hotel,
            attributes: ["id", "name"],
          },
        ],
      });

      return updatedImage;
    } catch (error) {
      throw new Error(`Error al actualizar imagen: ${error.message}`);
    }
  }

  // Eliminar imagen
  async deleteImage(id) {
    try {
      const foundImage = await Image.findByPk(id);
      if (!foundImage) {
        throw new Error("Imagen no encontrada");
      }

      await foundImage.destroy();
      return { id, message: "Imagen eliminada correctamente" };
    } catch (error) {
      throw new Error(`Error al eliminar imagen: ${error.message}`);
    }
  }

  // Obtener imágenes por hotel
  async getImagesByHotel(hotelId) {
    try {
      // Verificar que el hotel existe
      const hotel = await Hotel.findByPk(hotelId);
      if (!hotel) {
        throw new Error("El hotel especificado no existe");
      }

      const images = await Image.findAll({
        where: { hotelId },
        include: [
          {
            model: Hotel,
            attributes: ["id", "name"],
          },
        ],
      });
      return images;
    } catch (error) {
      throw new Error(`Error al obtener imágenes por hotel: ${error.message}`);
    }
  }
}

module.exports = new ImageService();
