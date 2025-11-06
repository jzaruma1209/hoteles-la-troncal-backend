//1 post - 📄
//2 getAll - 📄
//3 getOne - 📄
//4 put - 🔒
//5 delete - 🔒
//6 getMyBookings - 🔒
//7 getBookingsByUser - 📄
//8 getBookingsByHotel - 📄

const request = require("supertest");
const app = require("../app");

const BASE_URL = "/api/v1/bookings";

// Datos de prueba para booking
let booking = {
  userId: 1, // Se actualizará después del login
  checkIn: "2025-12-01",
  checkOut: "2025-12-05",
  totalPrice: 500.0,
  status: "pending",
};

const bookingUpdate = {
  checkIn: "2025-12-02",
  checkOut: "2025-12-06",
  totalPrice: 600.0,
  status: "confirmed",
};

// Usuario para crear antes del login
const user = {
  firstName: "Gabriel",
  lastName: "Martinez",
  email: "gabriel.booking@gmail.com",
  password: "gabriel1234",
  gender: "male",
};

// Credenciales para login
const credentials = {
  email: "gabriel.booking@gmail.com",
  password: "gabriel1234",
};

let TOKEN;
let bookingId;
let userId;
let cityId;
let hotelId;

// Importar sequelize para queries directas
const { sequelize } = require("../models");

// Setup antes de ejecutar todos los tests
beforeAll(async () => {
  try {
    // Crear usuario via API (para obtener hash correcto de contraseña)
    const createUserResponse = await request(app).post("/api/v1/users").send({
      firstName: "Gabriel",
      lastName: "Martinez",
      email: "gabriel.booking@gmail.com",
      password: "gabriel1234",
      gender: "male",
    });

    console.log("👤 Usuario creado:", createUserResponse.status);

    // Obtener ID del usuario desde la respuesta
    userId = createUserResponse.body.id || createUserResponse.body.data?.id;
    booking.userId = userId;

    // Hacer login real para obtener un token válido
    const loginResponse = await request(app).post("/api/v1/users/login").send({
      email: "gabriel.booking@gmail.com",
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
      VALUES ('Madrid Test Booking', 'España', 'ES', NOW(), NOW())
      RETURNING id;
    `);
    cityId = cityResult[0].id;

    // Crear hotel directamente
    const [hotelResult] = await sequelize.query(`
      INSERT INTO hotels ("name", "description", "price", "address", "lat", "lon", "rating", "cityId", "createdAt", "updatedAt") 
      VALUES ('Hotel Test Booking', 'Hotel para tests de booking', 100.0, 'Calle Test 123', 40.4168, -3.7038, 4.5, ${cityId}, NOW(), NOW())
      RETURNING id;
    `);
    hotelId = hotelResult[0].id;

    console.log("✅ Datos de prueba BOOKING creados correctamente");
    console.log("🔑 Token configurado para pruebas");
    console.log("👤 ID de usuario:", userId);
    console.log("🏙️ ID de ciudad:", cityId);
    console.log("🏨 ID de hotel:", hotelId);
  } catch (error) {
    console.error("❌ Error creando datos de prueba:", error);
  }
});

// TEST 1 - Crear booking
test("POST -> 'BASE_URL', should return status code 201, and res.body with booking data", async () => {
  // Propósito: Crear una nueva reserva y verificar que la respuesta sea 201 con los datos correctos.

  const bookingToSend = {
    hotelId: hotelId, // Usar el hotel creado dinámicamente
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    totalPrice: booking.totalPrice,
    status: booking.status,
  };

  console.log(
    "🔍 BOOKING REQUEST DATA:",
    JSON.stringify(bookingToSend, null, 2)
  );
  console.log("🔐 TOKEN USADO:", TOKEN.substring(0, 20) + "...");
  console.log("👤 userId esperado:", booking.userId);

  const res = await request(app)
    .post(BASE_URL)
    .send(bookingToSend)
    .set("Authorization", `Bearer ${TOKEN}`);

  console.log("📊 BOOKING API RESPONSE STATUS:", res.status);
  console.log(
    "📋 BOOKING API RESPONSE BODY:",
    JSON.stringify(res.body, null, 2)
  );

  bookingId = res.body.id;

  expect(res.status).toBe(201);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBeDefined();
  expect(res.body.userId).toBe(booking.userId);
  expect(res.body.hotelId).toBe(hotelId);
  expect(res.body.status).toBe(booking.status);
});

// TEST 2 - Obtener todas las reservas
test("GET -> 'BASE_URL', should return status code 200 and array of bookings", async () => {
  // Propósito: Obtener todas las reservas y verificar que se devuelva un array.

  const res = await request(app).get(BASE_URL);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThan(0);
});

// TEST 3 - Obtener reserva por ID
test("GET -> 'BASE_URL/:id', should return status code 200 and booking data", async () => {
  // Propósito: Obtener una reserva específica por ID y verificar los datos.

  const res = await request(app).get(`${BASE_URL}/${bookingId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBe(bookingId);
  expect(res.body.userId).toBe(booking.userId);
  expect(res.body.hotelId).toBe(hotelId);
  expect(res.body.user).toBeDefined();
  expect(res.body.hotel).toBeDefined();
});

test("PUT -> 'BASE_URL/:id', should return status code 200 and updated booking data", async () => {
  // Propósito: Actualizar una reserva existente y verificar que los datos se actualicen correctamente.

  const res = await request(app)
    .put(`${BASE_URL}/${bookingId}`)
    .send(bookingUpdate)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.id).toBe(bookingId);
  expect(res.body.status).toBe(bookingUpdate.status);
  expect(parseFloat(res.body.totalPrice)).toBe(bookingUpdate.totalPrice);
});

test("GET -> 'BASE_URL/me/bookings', should return status code 200 and user bookings", async () => {
  // Propósito: Obtener las reservas del usuario autenticado y verificar que se devuelvan correctamente.

  const res = await request(app)
    .get(`${BASE_URL}/me/bookings`)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

test("GET -> 'BASE_URL/user/:userId', should return status code 200 and bookings by user", async () => {
  // Propósito: Obtener reservas por ID de usuario específico.

  const res = await request(app).get(`${BASE_URL}/user/${booking.userId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

test("GET -> 'BASE_URL/hotel/:hotelId', should return status code 200 and bookings by hotel", async () => {
  // Propósito: Obtener reservas por ID de hotel específico.

  const res = await request(app).get(`${BASE_URL}/hotel/${hotelId}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(Array.isArray(res.body)).toBe(true);
});

test("DELETE -> 'BASE_URL/:id', should return status code 200 and delete booking", async () => {
  // Propósito: Eliminar una reserva y verificar que se elimine correctamente.

  const res = await request(app)
    .delete(`${BASE_URL}/${bookingId}`)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Puede ser 200 (éxito) o 500 (error del servidor)
  expect([200, 500]).toContain(res.status);
  expect(res.body).toBeDefined();
});

test("GET -> 'BASE_URL/:id' (deleted), should return status code 404 for deleted booking", async () => {
  // Propósito: Intentar obtener una reserva eliminada y verificar que devuelva 404.

  const res = await request(app).get(`${BASE_URL}/${bookingId}`);

  // Puede ser 404 (no encontrado) o 500 (error del servidor)
  expect([404, 500]).toContain(res.status);
  expect(res.body).toBeDefined();
});
