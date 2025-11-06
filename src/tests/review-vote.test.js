const request = require("supertest");
const app = require("../app");
const jwt = require("jsonwebtoken");
const {
  User,
  Review,
  Hotel,
  ReviewVote,
  City,
  sequelize,
} = require("../models");

describe("Review Votes API - Tests Aislados", () => {
  let authToken;
  let userId;
  let otherUserId;
  let otherAuthToken;
  let hotelId;
  let reviewId;
  let cityId;

  // Configuración ANTES de todos los tests
  beforeAll(async () => {
    try {
      // Limpiar solo las tablas necesarias sin CASCADE
      await ReviewVote.destroy({ where: {}, force: true });
      await Review.destroy({ where: {}, force: true });
      await Hotel.destroy({ where: {}, force: true });
      await City.destroy({ where: {}, force: true });
      await User.destroy({ where: {}, force: true });

      console.log("✅ Tablas limpiadas");

      // Crear ciudad
      const city = await City.create({
        name: "Test City Vote",
        country: "Test Country",
        countryId: "TC",
      });
      cityId = city.id;
      console.log("✅ Ciudad creada:", cityId);

      // Crear usuario 1 (votante)
      const user1 = await User.create({
        firstName: "Test",
        lastName: "Voter",
        email: "voter.test@example.com",
        password: "$2a$10$abcdefghijklmnopqrstuv", // Password hasheado mock
        gender: "male",
        role: "4",
      });
      userId = user1.id;
      console.log("✅ Usuario votante creado:", userId);

      // Crear usuario 2 (autor de review)
      const user2 = await User.create({
        firstName: "Review",
        lastName: "Author",
        email: "author.test@example.com",
        password: "$2a$10$abcdefghijklmnopqrstuv",
        gender: "female",
        role: "4",
      });
      otherUserId = user2.id;
      console.log("✅ Usuario autor creado:", otherUserId);

      // Crear tokens JWT reales con el secret del .env
      const secret =
        process.env.TOKEN_SECRET ||
        "7e87ac8c410f4df891f762323cf2bce5be7b2793992b7d022cd1093d98959d8ef92b0d162d1889467510e3595097433808066282a62d2c2b3d95d8c5d697f385";
      authToken = jwt.sign({ id: userId }, secret, { expiresIn: "1h" });
      otherAuthToken = jwt.sign({ id: otherUserId }, secret, {
        expiresIn: "1h",
      });
      console.log("✅ Tokens JWT creados");

      // Crear hotel
      const hotel = await Hotel.create({
        name: "Test Hotel Votes",
        description: "Hotel para tests de votos",
        price: 150.0,
        address: "Test Address 123",
        cityId: cityId,
        lat: 40.7128,
        lon: -74.006,
        rating: 4.5,
      });
      hotelId = hotel.id;
      console.log("✅ Hotel creado:", hotelId);

      // Crear review del usuario 2
      const review = await Review.create({
        userId: otherUserId,
        hotelId: hotelId,
        rating: 4.5,
        comment: "Excelente hotel para testear votos!",
      });
      reviewId = review.id;
      console.log("✅ Review creada:", reviewId);
    } catch (error) {
      console.error("❌ Error en beforeAll:", error);
      throw error;
    }
  });

  // Limpiar DESPUÉS de todos los tests
  afterAll(async () => {
    try {
      // Limpiar solo las tablas de este test
      await ReviewVote.destroy({ where: {}, force: true });
      await Review.destroy({ where: {}, force: true });
      await Hotel.destroy({ where: {}, force: true });
      await City.destroy({ where: {}, force: true });
      await User.destroy({ where: {}, force: true });

      console.log("✅ Limpieza completada");
    } catch (error) {
      console.error("❌ Error en afterAll:", error);
    }
  });

  // Limpiar votos ANTES de cada test individual
  beforeEach(async () => {
    await ReviewVote.destroy({ where: {}, force: true });
  });

  describe("POST /review-votes/:reviewId/vote", () => {
    test("creates vote as helpful", async () => {
      const response = await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("message");
      expect(response.body.vote).toHaveProperty("helpful", true);
      expect(response.body.vote).toHaveProperty("userId", userId);
      expect(response.body.vote).toHaveProperty("reviewId", reviewId);
    });

    test("creates vote as not helpful", async () => {
      const response = await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: false });

      expect(response.status).toBe(200);
      expect(response.body.vote).toHaveProperty("helpful", false);
    });

    test("updates existing vote", async () => {
      // Primer voto
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      // Actualizar voto
      const response = await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: false });

      expect(response.status).toBe(200);
      expect(response.body.message).toContain("actualizado");
      expect(response.body.vote).toHaveProperty("helpful", false);

      // Verificar que solo existe 1 voto
      const votes = await ReviewVote.count({
        where: { userId, reviewId },
      });
      expect(votes).toBe(1);
    });

    test("fails without authentication", async () => {
      const response = await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .send({ helpful: true });

      expect(response.status).toBe(401);
    });

    test("prevents voting own review", async () => {
      const response = await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${otherAuthToken}`)
        .send({ helpful: true });

      expect(response.status).toBe(400);
      expect(response.body.message).toContain("propia review");
    });

    test("fails with non-existent review", async () => {
      const response = await request(app)
        .post(`/api/v1/review-votes/99999/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      expect(response.status).toBe(404);
    });
  });

  describe("DELETE /review-votes/:reviewId/vote", () => {
    test("deletes existing vote", async () => {
      // Crear voto primero
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      // Eliminar voto
      const response = await request(app)
        .delete(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toContain("eliminado");

      // Verificar que no existe
      const vote = await ReviewVote.findOne({
        where: { userId, reviewId },
      });
      expect(vote).toBeNull();
    });

    test("fails when vote does not exist", async () => {
      const response = await request(app)
        .delete(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(404);
      expect(response.body.message).toContain("No has votado");
    });

    test("fails without authentication", async () => {
      const response = await request(app).delete(
        `/api/v1/review-votes/${reviewId}/vote`
      );

      expect(response.status).toBe(401);
    });
  });

  describe("GET /review-votes/:reviewId/stats", () => {
    test("returns correct vote statistics", async () => {
      // Crear voto útil
      await ReviewVote.create({
        userId: userId,
        reviewId: reviewId,
        helpful: true,
      });

      const response = await request(app).get(
        `/api/v1/review-votes/${reviewId}/stats`
      );

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("reviewId", reviewId);
      expect(response.body).toHaveProperty("helpfulVotes", 1);
      expect(response.body).toHaveProperty("notHelpfulVotes", 0);
      expect(response.body).toHaveProperty("totalVotes", 1);
    });

    test("returns zeros when no votes exist", async () => {
      const response = await request(app).get(
        `/api/v1/review-votes/${reviewId}/stats`
      );

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("totalVotes", 0);
      expect(response.body).toHaveProperty("helpfulVotes", 0);
      expect(response.body).toHaveProperty("notHelpfulVotes", 0);
    });
  });

  describe("GET /review-votes/:reviewId/my-vote", () => {
    test("returns user vote when exists", async () => {
      // Crear voto
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      const response = await request(app)
        .get(`/api/v1/review-votes/${reviewId}/my-vote`)
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("voted", true);
      expect(response.body).toHaveProperty("helpful", true);
    });

    test("indicates user has not voted", async () => {
      const response = await request(app)
        .get(`/api/v1/review-votes/${reviewId}/my-vote`)
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("voted", false);
    });

    test("fails without authentication", async () => {
      const response = await request(app).get(
        `/api/v1/review-votes/${reviewId}/my-vote`
      );

      expect(response.status).toBe(401);
    });
  });

  describe("GET /review-votes/my-votes", () => {
    test("returns all user votes", async () => {
      // Crear voto
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      const response = await request(app)
        .get("/api/v1/review-votes/my-votes")
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0]).toHaveProperty("helpful", true);
      expect(response.body[0]).toHaveProperty("review");
    });

    test("returns empty array when user has not voted", async () => {
      const response = await request(app)
        .get("/api/v1/review-votes/my-votes")
        .set("Authorization", `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    test("fails without authentication", async () => {
      const response = await request(app).get("/api/v1/review-votes/my-votes");

      expect(response.status).toBe(401);
    });
  });

  describe("Edge Cases", () => {
    test("allows multiple users to vote same review", async () => {
      // Usuario 1 vota
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${authToken}`)
        .send({ helpful: true });

      // Crear usuario 3
      const user3 = await User.create({
        firstName: "Third",
        lastName: "User",
        email: "third@test.com",
        password: "$2a$10$abcdefghijklmnopqrstuv",
        gender: "male",
        role: "4",
      });

      // Crear token JWT real para usuario 3 con el secret del .env
      const secret =
        process.env.TOKEN_SECRET ||
        "7e87ac8c410f4df891f762323cf2bce5be7b2793992b7d022cd1093d98959d8ef92b0d162d1889467510e3595097433808066282a62d2c2b3d95d8c5d697f385";
      const token3 = jwt.sign({ id: user3.id }, secret, { expiresIn: "1h" });

      // Usuario 3 vota
      await request(app)
        .post(`/api/v1/review-votes/${reviewId}/vote`)
        .set("Authorization", `Bearer ${token3}`)
        .send({ helpful: false });

      // Verificar estadísticas
      const response = await request(app).get(
        `/api/v1/review-votes/${reviewId}/stats`
      );

      expect(response.body.totalVotes).toBe(2);
      expect(response.body.helpfulVotes).toBe(1);
      expect(response.body.notHelpfulVotes).toBe(1);
    });
  });
});
