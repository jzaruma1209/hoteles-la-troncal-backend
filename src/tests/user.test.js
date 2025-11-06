//1 post - 📄
//2 login - 📄
//3 getAll - 🔒
//4 getOne - 🔒
//5 logged - 🔒
//6 put - 🔒
//7 delete - 🔒

const request = require("supertest");
const app = require("../app");

const BASE_URL = "/api/v1/users";

const user = {
  firstName: "Gabriel",
  lastName: "Martinez",
  email: "gabriel@gmail.com",
  password: "gabriel1234",
  gender: "male",
};

const credentials = {
  email: "gabriel@gmail.com",
  password: "gabriel1234",
};

let TOKEN;
let userId;

test("POST -> 'BASE_URL/register', should return status code 201, and res.body.email === user.email", async () => {
  // Propósito: Registrar (crear) un nuevo usuario y verificar que la respuesta sea 201 y el email devuelto coincida con el enviado.

  const res = await request(app).post(BASE_URL).send(user);

  userId = res.body.data.id;

  expect(res.status).toBe(201);
  expect(res.body).toBeDefined();
  expect(res.body.data).toBeDefined();
  expect(res.body.data.id).toBeDefined();
  expect(res.body.data.email).toBe(user.email);
});
// ...existing code...
test("POST -> 'BASE_URL/login', should return statusCode 200, res.body.user and res.body.token to be defined", async () => {
  // Propósito: Hacer login con credenciales válidas y comprobar que se recibe un token y la información del usuario.

  const res = await request(app).post(`${BASE_URL}/login`).send(credentials);

  TOKEN = res.body.data.token;

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.data).toBeDefined();
  expect(res.body.data.token).toBeDefined();
  expect(res.body.data.user).toBeDefined();
  expect(res.body.data.user.email).toBe(credentials.email);
  expect(typeof res.body.data.token).toBe("string");
});

test("GET -> 'BASE_URL', should return status code 403 for non-admin users", async () => {
  // Propósito: Intentar obtener la lista de usuarios con un token de usuario normal y confirmar que se rechaza con 403.
  const res = await request(app)
    .get(BASE_URL)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Usuario con rol '4' (normal) no tiene permisos de admin
  expect(res.status).toBe(403);
  expect(res.body).toBeDefined();
  expect(res.body.message || res.body.error).toBeDefined();
});

test("GET -> 'BASE_URL/profile', should return status code 200 and logged user profile", async () => {
  // Propósito: Obtener el perfil del usuario autenticado y verificar campos básicos (email, nombre, apellido).
  const res = await request(app)
    .get(`${BASE_URL}/profile`)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.data).toBeDefined();
  expect(res.body.data.email).toBe(user.email);
  expect(res.body.data.firstName).toBe(user.firstName);
  expect(res.body.data.lastName).toBe(user.lastName);
});

test("GET -> 'BASE_URL/:id', should return status code 404 or 403 for non-admin users", async () => {
  // Propósito: Intentar obtener datos de otro usuario por id con un usuario no-admin y esperar 403 o 404.
  const res = await request(app)
    .get(`${BASE_URL}/${userId}`)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Esperar 404 (not found) o 403 (forbidden) para usuarios normales
  expect([403, 404]).toContain(res.status);
  expect(res.body).toBeDefined();
});

test("PUT -> 'BASE_URL/profile', should return status code 200 and update logged user profile", async () => {
  // Propósito: Actualizar el perfil del usuario autenticado y comprobar que los datos se actualizan correctamente.
  const userUpdate = {
    firstName: "GabrielUpdated",
    lastName: "MartinezUpdated",
    email: user.email,
    password: user.password,
    gender: user.gender,
  };

  const res = await request(app)
    .put(`${BASE_URL}/profile`)
    .send(userUpdate)
    .set("Authorization", `Bearer ${TOKEN}`);

  expect(res.status).toBe(200);
  expect(res.body).toBeDefined();
  expect(res.body.data).toBeDefined();
  expect(res.body.data.firstName).toBe(userUpdate.firstName);
  expect(res.body.data.lastName).toBe(userUpdate.lastName);
});

test("PUT -> 'BASE_URL/:id', should return status code 404 or 403 for non-admin users", async () => {
  // Propósito: Intentar actualizar otro usuario por id con un usuario no-admin y esperar 403 o 404.
  const userUpdate = {
    firstName: "AdminUpdated",
    lastName: "UserUpdated",
    email: user.email,
    password: user.password,
    gender: user.gender,
  };

  const res = await request(app)
    .put(`${BASE_URL}/${userId}`)
    .send(userUpdate)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Esperar 404 (not found) o 403 (forbidden) para usuarios normales
  expect([403, 404]).toContain(res.status);
  expect(res.body).toBeDefined();
});

test("DELETE -> 'BASE_URL/:id', should return status code 404 or 403 for non-admin users", async () => {
  // Propósito: Intentar eliminar otro usuario con un usuario no-admin y verificar que se rechace (403) o no exista (404).
  const res = await request(app)
    .delete(`${BASE_URL}/${userId}`)
    .set("Authorization", `Bearer ${TOKEN}`);

  // Esperar 404 (not found) o 403 (forbidden) para usuarios normales
  expect([403, 404]).toContain(res.status);
  expect(res.body).toBeDefined();
});
// ...existing code...
