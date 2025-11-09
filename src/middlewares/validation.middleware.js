// Middleware para validar datos de usuario
const validateUserData = (req, res, next) => {
  const { firstName, lastName, email, password, gender, role } = req.body;

  // 🔒 Bloquear campo 'role' en registro público
  if (req.method === "POST" && req.path === "/" && role !== undefined) {
    return res.status(403).json({
      success: false,
      message: "No puedes especificar un rol al registrarte. Los usuarios se crean con rol USER por defecto.",
    });
  }

  // Validar campos requeridos para creación
  if (req.method === "POST" && req.path === "/") {
    if (!firstName || !lastName || !email || !password || !gender) {
      return res.status(400).json({
        success: false,
        message:
          "Todos los campos son requeridos: firstName, lastName, email, password, gender",
      });
    }
  }

  // Validar formato de email
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Formato de email inválido",
      });
    }
  }

  // Validar longitud de contraseña
  if (password) {
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "La contraseña debe tener al menos 6 caracteres",
      });
    }
  }

  // Validar género
  if (gender) {
    if (!["male", "female"].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: 'El género debe ser "male" o "female"',
      });
    }
  }

  // Validar nombres (solo letras y espacios)
  if (firstName) {
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(firstName)) {
      return res.status(400).json({
        success: false,
        message: "El nombre solo puede contener letras y espacios",
      });
    }
  }

  if (lastName) {
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(lastName)) {
      return res.status(400).json({
        success: false,
        message: "El apellido solo puede contener letras y espacios",
      });
    }
  }

  next();
};

// Middleware para validar datos de login
const validateLoginData = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email y contraseña son requeridos",
    });
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Formato de email inválido",
    });
  }

  next();
};

// Middleware para validar ID de usuario
const validateUserId = (req, res, next) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "ID de usuario inválido",
    });
  }

  next();
};

// Middleware para validar datos de hotel
const validateHotelData = (req, res, next) => {
  const { name, description, price, address, lat, lon, rating, cityId } =
    req.body;

  // Validar campos requeridos para creación
  if (req.method === "POST") {
    if (
      !name ||
      !description ||
      !price ||
      !address ||
      lat === undefined ||
      lon === undefined ||
      !rating ||
      !cityId
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Todos los campos son requeridos: name, description, price, address, lat, lon, rating, cityId",
      });
    }
  }

  // Validar nombre del hotel
  if (name && name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "El nombre del hotel debe tener al menos 2 caracteres",
    });
  }

  // Validar descripción
  if (description && description.trim().length < 10) {
    return res.status(400).json({
      success: false,
      message: "La descripción debe tener al menos 10 caracteres",
    });
  }

  // Validar precio
  if (price !== undefined) {
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      return res.status(400).json({
        success: false,
        message: "El precio debe ser un número mayor a 0",
      });
    }
  }

  // Validar coordenadas (latitud)
  if (lat !== undefined) {
    const latNum = parseFloat(lat);
    if (isNaN(latNum) || latNum < -90 || latNum > 90) {
      return res.status(400).json({
        success: false,
        message: "La latitud debe estar entre -90 y 90",
      });
    }
  }

  // Validar coordenadas (longitud)
  if (lon !== undefined) {
    const lonNum = parseFloat(lon);
    if (isNaN(lonNum) || lonNum < -180 || lonNum > 180) {
      return res.status(400).json({
        success: false,
        message: "La longitud debe estar entre -180 y 180",
      });
    }
  }

  // Validar rating
  if (rating !== undefined) {
    const ratingNum = parseFloat(rating);
    if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
      return res.status(400).json({
        success: false,
        message: "El rating debe estar entre 0 y 5",
      });
    }
  }

  // Validar cityId
  if (cityId && (isNaN(cityId) || parseInt(cityId) <= 0)) {
    return res.status(400).json({
      success: false,
      message: "El cityId debe ser un número válido mayor a 0",
    });
  }

  next();
};

// Middleware para validar ID de hotel
const validateHotelId = (req, res, next) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "ID de hotel inválido",
    });
  }

  next();
};

// Middleware para validar datos de imagen
const validateImageData = (req, res, next) => {
  const { url, alt, hotelId } = req.body;

  // Validar campos requeridos para creación
  if (req.method === "POST") {
    if (!url || !hotelId) {
      return res.status(400).json({
        success: false,
        message: "Los campos url y hotelId son requeridos",
      });
    }
  }

  // Validar URL
  if (url) {
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(url)) {
      return res.status(400).json({
        success: false,
        message: "La URL debe ser válida y comenzar con http:// o https://",
      });
    }
  }

  // Validar alt text (opcional, pero si está presente debe ser válido)
  if (alt && alt.trim().length < 1) {
    return res.status(400).json({
      success: false,
      message: "El texto alternativo debe tener al menos 1 caracter",
    });
  }

  // Validar hotelId
  if (hotelId && (isNaN(hotelId) || parseInt(hotelId) <= 0)) {
    return res.status(400).json({
      success: false,
      message: "El hotelId debe ser un número válido mayor a 0",
    });
  }

  next();
};

// Middleware para validar ID de imagen
const validateImageId = (req, res, next) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "ID de imagen inválido",
    });
  }

  next();
};

module.exports = {
  validateUserData,
  validateLoginData,
  validateUserId,
  validateHotelData,
  validateHotelId,
  validateImageData,
  validateImageId,
};
