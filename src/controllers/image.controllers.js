const imageService = require("../services/image.services");
const catchError = require("../utils/catchError");

// Obtener todas las imágenes
const getAllImages = catchError(async (req, res) => {
  const images = await imageService.getAllImages();
  res.status(200).json({
    success: true,
    message: "Imágenes obtenidas correctamente",
    data: images,
  });
});

// Obtener imagen por ID
const getImageById = catchError(async (req, res) => {
  const { id } = req.params;
  const image = await imageService.getImageById(id);
  res.status(200).json({
    success: true,
    message: "Imagen obtenida correctamente",
    data: image,
  });
});

// Crear nueva imagen
const createImage = catchError(async (req, res) => {
  const imageData = req.body;
  const newImage = await imageService.createImage(imageData);
  res.status(201).json({
    success: true,
    message: "Imagen creada correctamente",
    data: newImage,
  });
});

// Actualizar imagen
const updateImage = catchError(async (req, res) => {
  const { id } = req.params;
  const imageData = req.body;
  const updatedImage = await imageService.updateImage(id, imageData);
  res.status(200).json({
    success: true,
    message: "Imagen actualizada correctamente",
    data: updatedImage,
  });
});

// Eliminar imagen
const deleteImage = catchError(async (req, res) => {
  const { id } = req.params;
  const result = await imageService.deleteImage(id);
  res.status(200).json({
    success: true,
    message: "Imagen eliminada correctamente",
    data: result,
  });
});

// Obtener imágenes por hotel
const getImagesByHotel = catchError(async (req, res) => {
  const { hotelId } = req.params;
  const images = await imageService.getImagesByHotel(hotelId);
  res.status(200).json({
    success: true,
    message: "Imágenes obtenidas por hotel correctamente",
    data: images,
  });
});

module.exports = {
  getAllImages,
  getImageById,
  createImage,
  updateImage,
  deleteImage,
  getImagesByHotel,
};
