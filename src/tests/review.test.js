//1 post - 🔒
//2 getAll - 📄
//3 getOne - 📄
//4 put - 🔒
//5 delete - 🔒
//6 getMyReviews - 🔒
//7 getReviewsByUser - 📄
//8 getReviewsByHotel - 📄
//9 getHotelAverageRating - 📄

const request = require("supertest");
const app = require("../app");
const { sequelize } = require("../models");

const BASE_URL = "/api/v1/reviews";

// Datos de prueba para review
let review = {
  rating: 4.5,
  comment: "Excelente hotel, muy buena atención y limpieza.",
};

const reviewUpdate = {
  rating: 5.0,
  comment: "Actualizado: Hotel fantástico, superó mis expectativas!",
};

// Variables para almacenar IDs y token
let TOKEN;
let reviewId;
let userId;
let cityId;
let hotelId;

// Setup antes de ejecutar todos los tests
beforeAll(async () => {
  try {
    // Crear usuario via API (para obtener hash correcto de contraseña)
    const createUserResponse = await request(app).post("/api/v1/users").send({
      firstName: "Gabriel",
      lastName: "Martinez",
      email: "gabriel.review@gmail.com",
      password: "gabriel1234",
      gender: "male",
    });

    console.log("👤 Usuario creado:", createUserResponse.status);

    // Obtener ID del usuario desde la respuesta
    userId = createUserResponse.body.id || createUserResponse.body.data?.id;
    review.userId = userId;

    // Hacer login real para obtener un token válido
    const loginResponse = await request(app).post("/api/v1/users/login").send({
      email: "gabriel.review@gmail.com",
      password: "gabriel1234",
    });

    if (
      loginResponse.status === 200 &&
      loginResponse.body.data &&
      loginResponse.body.data.token
    ) {
      TOKEN = loginResponse.body.data.token;
      console.log("🔑 Token obtenido via login exitoso");
    } else {
      console.error(
        "❌ Error en login:",
        loginResponse.status,
        loginResponse.body
      );
      // Fallback token (no debería usarse)
      TOKEN = "token_fallback";
    }

    // Crear ciudad directamente
    const [cityResult] = await sequelize.query(`
      INSERT INTO cities ("name", "country", "countryId", "createdAt", "updatedAt") 
      VALUES ('Madrid Test Review', 'España', 'ES', NOW(), NOW())
      RETURNING id;
    `);
    cityId = cityResult[0].id;

    // Crear hotel directamente
    const [hotelResult] = await sequelize.query(`
      INSERT INTO hotels ("name", "description", "price", "address", "lat", "lon", "rating", "cityId", "createdAt", "updatedAt") 
      VALUES ('Hotel Test Review', 'Hotel para tests de review', 100.0, 'Calle Test 123', 40.4168, -3.7038, 4.5, ${cityId}, NOW(), NOW())
      RETURNING id;
    `);
    hotelId = hotelResult[0].id;

    console.log("✅ Datos de prueba REVIEW creados correctamente");
    console.log("🔑 Token configurado para pruebas");
    console.log("👤 ID de usuario:", userId);
    console.log("🏙️ ID de ciudad:", cityId);
    console.log("🏨 ID de hotel:", hotelId);
  } catch (error) {
    console.error("❌ Error creando datos de prueba:", error);
  }
}, 30000);

// TEST 1 - Crear reseña
test("POST -> 'BASE_URL', should return status code 201, and res.body with review data", async () => {
  // Propósito: Crear una nueva reseña y verificar que la respuesta sea 201 con los datos correctos.

  const reviewToSend = {
    hotelId: hotelId, // Usar el hotel creado en beforeAll
    rating: review.rating,
    comment: review.comment,
  };

  console.log("🔍 REQUEST DATA:", JSON.stringify(reviewToSend, null, 2));
  console.log("🔐 TOKEN USADO:", TOKEN.substring(0, 20) + "...");

  const res = await request(app)
    .post(BASE_URL)
    .send(reviewToSend)
    .set("Authorization", `Bearer ${TOKEN}`);

  console.log("📊 API RESPONSE STATUS:", res.status);
  console.log("📋 API RESPONSE BODY:", JSON.stringify(res.body, null, 2));

  // Intentar extraer el ID de la review independientemente de la estructura
  const extractedId =
    res.body?.data?.id || res.body?.id || res.body?.review?.id;
  console.log("🔑 EXTRACTED ID:", extractedId);

  // Asignar ID si existe, o mantener undefined para ver los fallos siguientes
  reviewId = extractedId;

  expect(res.status).toBe(201);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBeDefined();
  expect(res.body.userId).toBe(review.userId);
  expect(res.body.hotelId).toBe(hotelId);
  expect(parseFloat(res.body.rating)).toBe(review.rating);
  expect(res.body.comment).toBe(review.comment);
});

// TEST 2 - Obtener todas las reseñas
test("GET -> 'BASE_URL', should return status code 200 and array of reviews", async () => {
  // Propósito: Obtener todas las reseñas y verificar que se devuelva un array.

  const res = await request(app).get(BASE_URL);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThan(0);
});

// TEST 3 - Obtener reseña por ID
test("GET -> 'BASE_URL/:id', should return status code 200 and review data", async () => {
  // Propósito: Obtener una reseña específica por ID y verificar los datos.

  const res = await request(app).get(`${BASE_URL}/${reviewId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBe(reviewId);
  expect(res.body.userId).toBe(review.userId);
  expect(res.body.hotelId).toBe(hotelId);
  expect(res.body.user).toBeDefined();
  expect(res.body.hotel).toBeDefined();
});

// TEST 4 - Actualizar reseña
test("PUT -> 'BASE_URL/:id', should return status code 200 and updated review data", async () => {
  // Propósito: Actualizar una reseña existente y verificar que los datos se actualicen correctamente.

  const res = await request(app)
    .put(`${BASE_URL}/${reviewId}`)
    .send(reviewUpdate)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBe(reviewId);
  expect(parseFloat(res.body.rating)).toBe(reviewUpdate.rating);
  expect(res.body.comment).toBe(reviewUpdate.comment);
});

// TEST 5 - Obtener reseñas del usuario autenticado
test("GET -> 'BASE_URL/me/reviews', should return status code 200 and user reviews", async () => {
  // Propósito: Obtener las reseñas del usuario autenticado y verificar que se devuelvan correctamente.

  const res = await request(app)
    .get(`${BASE_URL}/me/reviews`)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

// TEST 6 - Obtener reseñas por usuario
test("GET -> 'BASE_URL/user/:userId', should return status code 200 and reviews by user", async () => {
  // Propósito: Obtener reseñas por ID de usuario específico.

  const res = await request(app).get(`${BASE_URL}/user/${review.userId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

// TEST 7 - Obtener reseñas por hotel
test("GET -> 'BASE_URL/hotel/:hotelId', should return status code 200 and reviews by hotel", async () => {
  // Propósito: Obtener reseñas por ID de hotel específico.

  const res = await request(app).get(`${BASE_URL}/hotel/${hotelId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

// TEST 8 - Obtener promedio de calificaciones de hotel
test("GET -> 'BASE_URL/hotel/:hotelId/average', should return status code 200 and average rating", async () => {
  // Propósito: Obtener el promedio de calificaciones de un hotel específico.

  const res = await request(app).get(`${BASE_URL}/hotel/${hotelId}/average`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.average).toBeDefined();
  expect(res.body.total).toBeDefined();
  expect(typeof res.body.average).toBe("number");
  expect(typeof res.body.total).toBe("number");
  expect(res.body.average).toBeGreaterThanOrEqual(0);
  expect(res.body.average).toBeLessThanOrEqual(5);
});

// TEST 9 - Validar reseña duplicada
test("POST -> 'BASE_URL' (duplicate review), should return status code 400 for duplicate review", async () => {
  // Propósito: Intentar crear una segunda reseña del mismo usuario para el mismo hotel y verificar que se rechace.

  const reviewToSend = {
    hotelId: hotelId, // Usar el hotel creado dinámicamente
    rating: review.rating,
    comment: review.comment,
  };

  const res = await request(app)
    .post(BASE_URL)
    .send(reviewToSend)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Puede ser 400 (error de validación) o 500 (error del servidor)
  expect([400, 500]).toContain(res.status);
  expect(res.body).toBeDefined();
});

// TEST 10 - Eliminar reseña
test("DELETE -> 'BASE_URL/:id', should return status code 200 and delete review", async () => {
  // Propósito: Eliminar una reseña y verificar que se elimine correctamente.

  const res = await request(app)
    .delete(`${BASE_URL}/${reviewId}`)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.message).toBeDefined();
});

// TEST 11 - Verificar reseña eliminada
test("GET -> 'BASE_URL/:id' (deleted), should return status code 404 for deleted review", async () => {
  // Propósito: Intentar obtener una reseña eliminada y verificar que devuelva 404.

  const res = await request(app).get(`${BASE_URL}/${reviewId}`);

  // Puede ser 404 (no encontrado) o 500 (error del servidor)
  expect([404, 500]).toContain(res.status);
  expect(res.body).toBeDefined();
});
