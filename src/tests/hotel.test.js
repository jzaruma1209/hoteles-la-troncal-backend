const request = require("supertest");
const app = require("../app");
const { Hotel, City, User } = require("../models");

describe("Hotel API Tests", () => {
  let token;
  let hotelId;
  let cityId;
  let userId;

  const BASE_URL = "/api/v1/hotels";

  const testUser = {
    firstName: "Test",
    lastName: "Hotel",
    email: "test.hotel@gmail.com",
    password: "test1234",
    gender: "male",
    role: "1", // Admin role
  };

  const testCity = {
    name: "Barcelona Test",
    country: "España",
    countryId: "ES",
  };

  const hotelData = {
    name: "Grand Hotel Test",
    description: "Un hotel de lujo para pruebas automatizadas",
    price: 199.99,
    address: "Calle Test 123",
    lat: 41.3851,
    lon: 2.1734,
    rating: 4.7,
  };

  const updatedHotelData = {
    name: "Updated Hotel Test",
    description: "Un hotel renovado para pruebas",
    price: 249.99,
    rating: 4.8,
  };

  // Setup - crear usuario, ciudad y obtener token
  beforeAll(async () => {
    try {
      // Limpiar datos de prueba previos
      await Hotel.destroy({
        where: { name: [hotelData.name, updatedHotelData.name] },
        force: true,
      });
      await City.destroy({ where: { name: testCity.name }, force: true });
      await User.destroy({ where: { email: testUser.email }, force: true });

      // Crear ciudad para tests
      const city = await City.create(testCity);
      cityId = city.id;

      // Añadir cityId al hotel de prueba
      hotelData.cityId = cityId;

      // Crear usuario admin directamente con hash de contraseña
      const bcrypt = require("bcrypt");
      const hashedPassword = await bcrypt.hash(testUser.password, 10);

      const user = await User.create({
        firstName: testUser.firstName,
        lastName: testUser.lastName,
        email: testUser.email,
        password: hashedPassword,
        gender: testUser.gender,
        role: "1", // Admin role
      });

      userId = user.id;

      // Login para obtener token
      const loginRes = await request(app).post("/api/v1/users/login").send({
        email: testUser.email,
        password: testUser.password,
      });

      if (loginRes.body && loginRes.body.data && loginRes.body.data.token) {
        token = loginRes.body.data.token;
      }
    } catch (error) {
      console.error("Error en setup:", error.message);
    }
  });

  // Limpiar después de tests
  afterAll(async () => {
    try {
      await Hotel.destroy({
        where: { name: [hotelData.name, updatedHotelData.name] },
        force: true,
      });
      await City.destroy({ where: { name: testCity.name }, force: true });
      await User.destroy({ where: { email: testUser.email }, force: true });
    } catch (error) {
      console.error("Error en cleanup:", error.message);
    }
  });

  // POST - Crear hotel
  test("POST -> 'BASE_URL', should return status code 201 and res.body.data.name === hotelData.name", async () => {
    const res = await request(app)
      .post(BASE_URL)
      .set("Authorization", `Bearer ${token}`)
      .send(hotelData);

    if (res.status === 201 && res.body && res.body.data) {
      hotelId = res.body.data.id;
    }

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(hotelData.name);
  });

  // GET - Obtener todos los hoteles
  test("GET -> 'BASE_URL', should return status code 200 and res.body.data to be an array", async () => {
    const res = await request(app).get(BASE_URL);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // GET - Obtener hotel por ID
  test("GET -> 'BASE_URL/:id', should return status code 200 and res.body.data.id === hotelId", async () => {
    if (!hotelId) return;

    const res = await request(app).get(`${BASE_URL}/${hotelId}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe(hotelId);
  });

  // GET - Obtener hoteles por ciudad
  test("GET -> 'BASE_URL/city/:cityId', should return status code 200 and hotels for specific city", async () => {
    const res = await request(app).get(`${BASE_URL}/city/${cityId}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // PUT - Actualizar hotel
  test("PUT -> 'BASE_URL/:id', should return status code 200 and updated hotel data", async () => {
    if (!hotelId || !token) return;

    const res = await request(app)
      .put(`${BASE_URL}/${hotelId}`)
      .set("Authorization", `Bearer ${token}`)
      .send(updatedHotelData);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(updatedHotelData.name);
  });

  // DELETE - Eliminar hotel
  test("DELETE -> 'BASE_URL/:id', should return status code 200", async () => {
    if (!hotelId || !token) return;

    const res = await request(app)
      .delete(`${BASE_URL}/${hotelId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
