const request = require("supertest");
const app = require("../app");
const { Image, Hotel, City, User } = require("../models");

describe("Image API Tests", () => {
  let token;
  let imageId;
  let hotelId;
  let cityId;
  let userId;

  const BASE_URL = "/api/v1/images";

  const testUser = {
    firstName: "Test",
    lastName: "Image",
    email: "test.image@gmail.com",
    password: "test1234",
    gender: "male",
    role: "1", // Admin role
  };

  const testCity = {
    name: "Madrid Test",
    country: "España",
    countryId: "ES",
  };

  const testHotel = {
    name: "Hotel Test Image",
    description: "Un hotel de prueba para imágenes",
    price: 150.0,
    address: "Calle Test 456",
    lat: 40.4168,
    lon: -3.7038,
    rating: 4.5,
  };

  const imageData = {
    url: "https://example.com/hotel-image1.jpg",
    alt: "Vista exterior del hotel test",
  };

  const updatedImageData = {
    url: "https://example.com/hotel-image-updated.jpg",
    alt: "Vista exterior del hotel test actualizada",
  };

  // Setup - crear usuario, ciudad, hotel y obtener token
  beforeAll(async () => {
    try {
      // Limpiar datos de prueba previos
      await Image.destroy({
        where: { url: [imageData.url, updatedImageData.url] },
        force: true,
      });
      await Hotel.destroy({ where: { name: testHotel.name }, force: true });
      await City.destroy({ where: { name: testCity.name }, force: true });
      await User.destroy({ where: { email: testUser.email }, force: true });

      // Crear ciudad para tests
      const city = await City.create(testCity);
      cityId = city.id;

      // Crear hotel para tests
      testHotel.cityId = cityId;
      const hotel = await Hotel.create(testHotel);
      hotelId = hotel.id;

      // Añadir hotelId a la imagen de prueba
      imageData.hotelId = hotelId;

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

      token = loginRes.body.data.token;
    } catch (error) {
      console.error("Error en beforeAll:", error);
      throw error;
    }
  }, 30000);

  // Cleanup
  afterAll(async () => {
    try {
      await Image.destroy({
        where: { url: [imageData.url, updatedImageData.url] },
        force: true,
      });
      await Hotel.destroy({ where: { name: testHotel.name }, force: true });
      await City.destroy({ where: { name: testCity.name }, force: true });
      await User.destroy({ where: { email: testUser.email }, force: true });
    } catch (error) {
      console.error("Error en afterAll:", error);
    }
  });

  describe("POST /images", () => {
    test("Debe crear una nueva imagen con datos válidos", async () => {
      const res = await request(app)
        .post(BASE_URL)
        .set("Authorization", `Bearer ${token}`)
        .send(imageData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Imagen creada correctamente");
      expect(res.body.data.url).toBe(imageData.url);
      expect(res.body.data.alt).toBe(imageData.alt);
      expect(res.body.data.hotelId).toBe(hotelId);
      expect(res.body.data.Hotel).toBeDefined();
      expect(res.body.data.Hotel.name).toBe(testHotel.name);

      imageId = res.body.data.id;
    });

    test("Debe fallar al crear imagen sin token", async () => {
      const res = await request(app).post(BASE_URL).send(imageData);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test("Debe fallar al crear imagen con datos inválidos", async () => {
      const invalidImageData = {
        url: "invalid-url",
        hotelId: hotelId,
      };

      const res = await request(app)
        .post(BASE_URL)
        .set("Authorization", `Bearer ${token}`)
        .send(invalidImageData);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    test("Debe fallar al crear imagen con hotel inexistente", async () => {
      const invalidImageData = {
        url: "https://example.com/test.jpg",
        hotelId: 99999,
      };

      const res = await request(app)
        .post(BASE_URL)
        .set("Authorization", `Bearer ${token}`)
        .send(invalidImageData);

      expect(res.status).toBe(500);
      expect(res.body).toHaveProperty("message");
    });
  });

  describe("GET /images", () => {
    test("Debe obtener todas las imágenes", async () => {
      const res = await request(app).get(BASE_URL);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Imágenes obtenidas correctamente");
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
      expect(res.body.data[0]).toHaveProperty("Hotel");
    });
  });

  describe("GET /images/:id", () => {
    test("Debe obtener una imagen por ID", async () => {
      const res = await request(app).get(`${BASE_URL}/${imageId}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Imagen obtenida correctamente");
      expect(res.body.data.id).toBe(imageId);
      expect(res.body.data.url).toBe(imageData.url);
      expect(res.body.data).toHaveProperty("Hotel");
    });

    test("Debe fallar con ID inválido", async () => {
      const res = await request(app).get(`${BASE_URL}/invalid-id`);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    test("Debe fallar con imagen no existente", async () => {
      const res = await request(app).get(`${BASE_URL}/99999`);

      expect(res.status).toBe(500);
      expect(res.body).toHaveProperty("message");
    });
  });

  describe("GET /images/hotel/:hotelId", () => {
    test("Debe obtener imágenes por hotel", async () => {
      const res = await request(app).get(`${BASE_URL}/hotel/${hotelId}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe(
        "Imágenes obtenidas por hotel correctamente"
      );
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
      expect(res.body.data[0].hotelId).toBe(hotelId);
    });

    test("Debe fallar con hotel inexistente", async () => {
      const res = await request(app).get(`${BASE_URL}/hotel/99999`);

      expect(res.status).toBe(500);
      expect(res.body).toHaveProperty("message");
    });
  });

  describe("PUT /images/:id", () => {
    test("Debe actualizar una imagen", async () => {
      const res = await request(app)
        .put(`${BASE_URL}/${imageId}`)
        .set("Authorization", `Bearer ${token}`)
        .send(updatedImageData);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Imagen actualizada correctamente");
      expect(res.body.data.url).toBe(updatedImageData.url);
      expect(res.body.data.alt).toBe(updatedImageData.alt);
    });

    test("Debe fallar al actualizar sin token", async () => {
      const res = await request(app)
        .put(`${BASE_URL}/${imageId}`)
        .send(updatedImageData);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test("Debe fallar con ID inválido", async () => {
      const res = await request(app)
        .put(`${BASE_URL}/invalid-id`)
        .set("Authorization", `Bearer ${token}`)
        .send(updatedImageData);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe("DELETE /images/:id", () => {
    test("Debe eliminar una imagen", async () => {
      const res = await request(app)
        .delete(`${BASE_URL}/${imageId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Imagen eliminada correctamente");
      expect(res.body.data.id).toBe(imageId.toString());
    });

    test("Debe fallar al eliminar sin token", async () => {
      const res = await request(app).delete(`${BASE_URL}/99999`);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test("Debe fallar con imagen ya eliminada", async () => {
      const res = await request(app)
        .delete(`${BASE_URL}/${imageId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(500);
      expect(res.body).toHaveProperty("message");
    });
  });
});
