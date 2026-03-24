# BookApp - Sistema Completo de Gestión de Reservas de Hoteles

![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![Express](https://img.shields.io/badge/Express-4.21.2-blue)
![Sequelize](https://img.shields.io/badge/Sequelize-6.37.4-red)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue)
![JWT](https://img.shields.io/badge/JWT-9.0.2-purple)
![Jest](https://img.shields.io/badge/Jest-30.2.0-orange)
![Tests](https://img.shields.io/badge/Tests-99%20Passing-brightgreen)

Una aplicacion robusta y escalable para la gestion y reserva de hoteles construida con Node.js, Express, Sequelize ORM y PostgreSQL. Incluye autenticacion JWT, sistema de roles, middlewares de seguridad, sistema de review-votes y una suite completa de testing.

## Caracteristicas Principales

- **Arquitectura MVC + Service Layer** - Estructura organizada y escalable
- **Autenticacion JWT** - Sistema de tokens seguro con expiracion configurable
- **Sistema de Roles** - Control de acceso granular (Admin, Moderator, Guest, User)
- **Middlewares de Seguridad** - Rate limiting, validaciones y sanitizacion
- **Encriptacion Bcrypt** - Hashing seguro de contrasenas con salt (10 rounds)
- **Base de Datos PostgreSQL** - Persistencia robusta con Sequelize ORM
- **Testing Completo** - ~99 tests con Jest y Supertest
- **API RESTful** - 40+ endpoints bien documentados y estructurados
- **Rate Limiting** - Proteccion contra ataques de fuerza bruta en login
- **Review Votes** - Sistema de votacion de resenas (util/no util)
- **Despliegue en Vercel** - Configuracion lista para serverless + Neon PostgreSQL
- **Seeder de Admin** - Creacion automatica de usuario administrador

## Stack Tecnologico

### Backend Framework

| Tecnologia | Version | Uso |
|---|---|---|
| **Node.js** | v16+ | Runtime de JavaScript |
| **Express.js** | 4.21.2 | Framework web |

### Base de Datos

| Tecnologia | Version | Uso |
|---|---|---|
| **PostgreSQL** | 13+ | Base de datos relacional |
| **Sequelize ORM** | 6.37.4 | Object-Relational Mapping |
| **pg** | 8.13.0 | Driver de PostgreSQL |
| **pg-hstore** | 2.3.4 | Serializacion hstore para PostgreSQL |

### Seguridad

| Tecnologia | Version | Uso |
|---|---|---|
| **bcrypt** | 6.0.0 | Hashing de contrasenas |
| **jsonwebtoken** | 9.0.2 | Autenticacion JWT |
| **helmet** | 8.0.0 | Headers de seguridad HTTP |
| **cors** | 2.8.5 | Cross-Origin Resource Sharing |

### Testing

| Tecnologia | Version | Uso |
|---|---|---|
| **Jest** | 30.2.0 | Framework de testing |
| **Supertest** | 7.1.4 | Testing de APIs HTTP |

### Utilidades

| Tecnologia | Version | Uso |
|---|---|---|
| **dotenv** | 16.4.5 | Gestion de variables de entorno |
| **nodemon** | 3.1.7 | Auto-recarga en desarrollo |
| **sequelize-cli** | 6.6.2 | Gestion de migraciones y seeders |

## Estructura del Proyecto

```
bookapp/
├── .env.example                     # Template de variables de entorno
├── .gitignore                       # Archivos ignorados por Git
├── .sequelizerc                     # Configuracion de rutas Sequelize CLI
├── .vercelignore                    # Archivos ignorados en deploy Vercel
├── jest.config.js                   # Configuracion de Jest
├── package.json                     # Dependencias y scripts
├── package-lock.json                # Lock de dependencias
├── roles.json                       # Definicion de roles (admin, moderator, guest, user)
├── vercel.json                      # Configuracion de despliegue Vercel
├── README.md                        # Documentacion principal
│
└── src/
    ├── app.js                       # Configuracion de Express (middleware, rutas)
    ├── server.js                    # Punto de entrada del servidor
    │
    ├── config/
    │   └── config.js                # Configuracion de BD por ambiente (dev/test/prod)
    │
    ├── controllers/
    │   ├── user.controllers.js      # Controladores de usuarios + autenticacion
    │   ├── city.controllers.js      # Controladores de ciudades
    │   ├── hotel.controllers.js     # Controladores de hoteles
    │   ├── image.controllers.js     # Controladores de imagenes
    │   ├── booking.controllers.js   # Controladores de reservas
    │   ├── review.controllers.js    # Controladores de resenas
    │   └── review-vote.controllers.js # Controladores de votos de resenas
    │
    ├── middlewares/
    │   ├── index.js                 # Exportador central de middlewares
    │   ├── auth.middleware.js       # Verificacion JWT
    │   ├── validation.middleware.js # Validacion de datos de entrada
    │   ├── rateLimit.middleware.js  # Rate limiting en login
    │   └── verifiedRole.js         # Verificacion de roles (RBAC)
    │
    ├── migrations/
    │   ├── 20250929190807-create-user.js        # Tabla users
    │   ├── 20251001142626-create-city.js        # Tabla cities
    │   ├── 20251002030300-create-hotel.js       # Tabla hotels
    │   ├── 20251002164323-create-image.js       # Tabla images
    │   ├── 20251007161623-create-booking.js     # Tabla Bookings
    │   ├── 20251007161954-create-review.js      # Tabla Reviews
    │   ├── 20251010000000-create-review-vote.js # Tabla ReviewVotes
    │   └── 20251010193648-create-review-vote.js
    │
    ├── models/
    │   ├── index.js                 # Cargador automatico de modelos
    │   ├── user.js                  # Modelo User
    │   ├── city.js                  # Modelo City
    │   ├── hotel.js                 # Modelo Hotel
    │   ├── image.js                 # Modelo Image
    │   ├── booking.js               # Modelo Booking
    │   ├── review.js                # Modelo Review
    │   └── reviewvote.js            # Modelo ReviewVote (tabla N:N)
    │
    ├── routes/
    │   ├── index.js                 # Router principal (monta todas las sub-rutas)
    │   ├── user.router.js           # Rutas de usuarios
    │   ├── city.router.js           # Rutas de ciudades
    │   ├── hotel.router.js          # Rutas de hoteles
    │   ├── image.router.js          # Rutas de imagenes
    │   ├── booking.router.js        # Rutas de reservas
    │   ├── review.router.js         # Rutas de resenas
    │   └── review-vote.router.js    # Rutas de votos de resenas
    │
    ├── seeders/
    │   └── 20251108000000-create-admin-user.js  # Seeder de usuario admin
    │
    ├── services/
    │   ├── user.services.js         # Logica de negocio de usuarios
    │   ├── city.services.js         # Logica de negocio de ciudades
    │   ├── hotel.services.js        # Logica de negocio de hoteles
    │   ├── image.services.js        # Logica de negocio de imagenes
    │   ├── booking.services.js      # Logica de negocio de reservas
    │   ├── review.services.js       # Logica de negocio de resenas
    │   └── review-vote.services.js  # Logica de negocio de votos
    │
    ├── tests/
    │   ├── setup.js                 # Configuracion global de tests
    │   ├── testMigrate.js           # Utilidad de reset de BD para tests
    │   ├── bcrypt.test.js           # Tests de encriptacion (9 tests)
    │   ├── booking.test.js          # Tests de reservas (8 tests)
    │   ├── city.test.js             # Tests de ciudades (5 tests)
    │   ├── hotel.test.js            # Tests de hoteles (8 tests)
    │   ├── image.test.js            # Tests de imagenes (9 tests)
    │   ├── review.test.js           # Tests de resenas (9 tests)
    │   ├── review-vote.test.js      # Tests de votos de resenas
    │   ├── user.test.js             # Tests de usuarios (7 tests)
    │   ├── middlewares.unit.test.js  # Tests unitarios de middlewares (15 tests)
    │   ├── roles.test.js            # Tests de sistema de roles (10 tests)
    │   └── rateLimit.timers.test.js  # Tests de rate limiting (8 tests)
    │
    └── utils/
        ├── catchError.js            # Wrapper de errores async para controladores
        ├── customErrors.js          # Clases de error personalizadas
        ├── connection.js            # Utilidad de conexion Sequelize
        └── errorHandler.js          # Handler global de errores Express
```

## Inicio Rapido

### 1. Clonar el proyecto

```bash
git clone https://github.com/Node-js-paul/work-final-gen39bookApp.git
cd bookapp-psql-production
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiar el archivo de ejemplo y configurar:

```bash
cp .env.example .env
```

Editar `.env` con tus valores:

```env
# Environment
NODE_ENV=development

# Puerto del servidor
PORT=8080

# JWT Configuration
TOKEN_SECRET=tu_token_secret_aqui
JWT_SECRET=tu_jwt_secret_aqui
TOKEN_EXPIRES_IN=1d

# Database URLs - Local Development
DATABASE_URL=postgres://postgres:root@127.0.0.1:5433/work_final
```

### 4. Configurar PostgreSQL

Asegurate de tener PostgreSQL instalado y ejecutandose:

- **Usuario**: postgres
- **Contrasena**: root
- **Base de datos**: work_final
- **Puerto**: 5433

Crear la base de datos:

```sql
CREATE DATABASE work_final;
```

### 5. Ejecutar migraciones

```bash
npx sequelize db:migrate
```

### 6. Ejecutar seeder de admin (opcional)

```bash
npm run db:seed
```

Esto crea un usuario administrador por defecto:
- **Email**: admin@bookapp.com
- **Contrasena**: Admin123!
- **Rol**: admin (ID: 1)

### 7. Ejecutar el servidor

```bash
# Desarrollo (con auto-reload)
npm run dev

# Produccion
npm start
```

El servidor estara disponible en `http://localhost:8080`

## Scripts Disponibles

| Script | Comando | Descripcion |
|---|---|---|
| `dev` | `nodemon src/server` | Ejecuta en modo desarrollo con auto-reload |
| `start` | `node src/server` | Ejecuta en modo produccion |
| `test` | `jest --detectOpenHandles` | Ejecuta todos los tests (resetea BD automaticamente) |
| `test:review-votes` | `jest src/tests/review-vote.test.js --detectOpenHandles --verbose` | Ejecuta solo tests de review-votes |
| `reset:migrate` | `node src/tests/testMigrate.js` | Resetea todas las migraciones (undo + migrate) |
| `db:seed` | `npx sequelize-cli db:seed:all` | Ejecuta los seeders |
| `db:seed:undo` | `npx sequelize-cli db:seed:undo:all` | Revierte los seeders |

> **Nota**: El script `test` ejecuta automaticamente `reset:migrate` antes de los tests (via `pretest` hook).

## Variables de Entorno

| Variable | Descripcion | Ejemplo |
|---|---|---|
| `NODE_ENV` | Ambiente de ejecucion | `development`, `test`, `production` |
| `PORT` | Puerto del servidor | `8080` |
| `TOKEN_SECRET` | Secreto para firmar tokens JWT | Hex string de 128 caracteres |
| `JWT_SECRET` | Secreto alternativo JWT | Hex string de 128 caracteres |
| `TOKEN_EXPIRES_IN` | Tiempo de expiracion del token | `1d`, `24h`, `3600` |
| `DATABASE_URL` | URL de conexion a PostgreSQL | `postgres://user:pass@host:port/db` |

Ver `.env.example` para la plantilla completa.

## Base de Datos

### Configuracion

El archivo `src/config/config.js` configura la conexion a PostgreSQL por ambiente:

- **development**: Usa `DATABASE_URL`, sin SSL, sin logging
- **test**: Usa `DATABASE_URL`, sin SSL, sin logging
- **production**: Usa `DATABASE_URL`, con SSL (`rejectUnauthorized: false`)

### Migraciones (7 tablas)

| Migracion | Tabla | Columnas principales |
|---|---|---|
| `create-user` | `Users` | id, firstName, lastName, email (unique), password, gender (ENUM), role |
| `create-city` | `Cities` | id, name, country, countryId |
| `create-hotel` | `Hotels` | id, name, description (TEXT), price (DECIMAL), address, lat, lon, rating, cityId |
| `create-image` | `Images` | id, url, alt, hotelId |
| `create-booking` | `Bookings` | id, userId, hotelId, checkIn, checkOut, totalPrice, status |
| `create-review` | `Reviews` | id, userId, hotelId, rating, comment (TEXT) |
| `create-review-vote` | `ReviewVotes` | id, userId, reviewId, helpful (BOOLEAN) |

### Relaciones entre modelos

```
City 1:N Hotel
Hotel 1:N Image
Hotel 1:N Booking
Hotel 1:N Review
User 1:N Booking
User 1:N Review
User 1:N ReviewVote
Review 1:N ReviewVote
User N:N Review (through ReviewVote)
```

### Seeders

| Seeder | Descripcion |
|---|---|
| `create-admin-user` | Crea usuario admin (`admin@bookapp.com` / `Admin123!`) con rol 1 |

## API Endpoints

**Base URL**: `http://localhost:8080/api/v1`

### Autenticacion y Usuarios (`/users`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| POST | `/users` | `validateUserData` | Registro de usuario | Publico |
| POST | `/users/login` | `rateLimitLogin`, `validateLoginData` | Login de usuario | Publico |
| GET | `/users` | `verifyJWT`, `verifyAdmin` | Listar todos los usuarios | Admin |
| GET | `/users/profile` | `verifyJWT` | Obtener perfil propio | Autenticado |
| PUT | `/users/profile` | `verifyJWT`, `validateUserData` | Actualizar perfil propio | Autenticado |
| GET | `/users/:id` | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId` | Obtener usuario por ID | Admin/Moderator |
| PUT | `/users/:id` | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId`, `validateUserData` | Actualizar usuario | Admin/Moderator |
| DELETE | `/users/:id` | `verifyJWT`, `verifyAdmin`, `validateUserId` | Eliminar usuario | Admin |

### Ciudades (`/cities`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| GET | `/cities` | - | Listar todas las ciudades | Publico |
| POST | `/cities` | `verifyJWT`, `verifyAdminOrModerator` | Crear ciudad | Admin/Moderator |
| GET | `/cities/country/:country` | - | Obtener ciudades por pais | Publico |
| GET | `/cities/:id` | - | Obtener ciudad por ID | Publico |
| PUT | `/cities/:id` | `verifyJWT`, `verifyAdminOrModerator` | Actualizar ciudad | Admin/Moderator |
| DELETE | `/cities/:id` | `verifyJWT`, `verifyAdmin` | Eliminar ciudad | Admin |

### Hoteles (`/hotels`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| GET | `/hotels` | - | Listar todos los hoteles | Publico |
| POST | `/hotels` | `verifyJWT`, `verifyAdminOrModerator`, `validateHotelData` | Crear hotel | Admin/Moderator |
| GET | `/hotels/city/:cityId` | - | Obtener hoteles por ciudad | Publico |
| GET | `/hotels/:id` | `validateHotelId` | Obtener hotel por ID | Publico |
| PUT | `/hotels/:id` | `verifyJWT`, `verifyAdminOrModerator`, `validateHotelId`, `validateHotelData` | Actualizar hotel | Admin/Moderator |
| DELETE | `/hotels/:id` | `verifyJWT`, `verifyAdmin`, `validateHotelId` | Eliminar hotel | Admin |

### Imagenes (`/images`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| GET | `/images` | - | Listar todas las imagenes | Publico |
| POST | `/images` | `verifyJWT`, `verifyAdminOrModerator`, `validateImageData` | Crear imagen | Admin/Moderator |
| GET | `/images/hotel/:hotelId` | - | Obtener imagenes por hotel | Publico |
| GET | `/images/:id` | `validateImageId` | Obtener imagen por ID | Publico |
| PUT | `/images/:id` | `verifyJWT`, `verifyAdminOrModerator`, `validateImageId`, `validateImageData` | Actualizar imagen | Admin/Moderator |
| DELETE | `/images/:id` | `verifyJWT`, `verifyAdmin`, `validateImageId` | Eliminar imagen | Admin |

### Reservas - Bookings (`/bookings`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| GET | `/bookings` | - | Listar todas las reservas | Publico |
| POST | `/bookings` | `verifyJWT` | Crear reserva | Autenticado |
| GET | `/bookings/user/:userId` | - | Obtener reservas por usuario | Publico |
| GET | `/bookings/hotel/:hotelId` | - | Obtener reservas por hotel | Publico |
| GET | `/bookings/me/bookings` | `verifyJWT` | Obtener mis reservas | Autenticado |
| GET | `/bookings/:id` | - | Obtener reserva por ID | Publico |
| PUT | `/bookings/:id` | `verifyJWT` | Actualizar reserva | Autenticado |
| DELETE | `/bookings/:id` | `verifyJWT` | Eliminar reserva | Autenticado |

### Resenas - Reviews (`/reviews`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| GET | `/reviews` | - | Listar todas las resenas | Publico |
| POST | `/reviews` | `verifyJWT` | Crear resena | Autenticado |
| GET | `/reviews/user/:userId` | - | Obtener resenas por usuario | Publico |
| GET | `/reviews/hotel/:hotelId` | - | Obtener resenas por hotel | Publico |
| GET | `/reviews/hotel/:hotelId/average` | - | Obtener rating promedio del hotel | Publico |
| GET | `/reviews/me/reviews` | `verifyJWT` | Obtener mis resenas | Autenticado |
| GET | `/reviews/:id` | - | Obtener resena por ID | Publico |
| PUT | `/reviews/:id` | `verifyJWT` | Actualizar resena | Autenticado |
| DELETE | `/reviews/:id` | `verifyJWT` | Eliminar resena | Autenticado |

### Votos de Resenas - Review Votes (`/review-votes`)

| Metodo | Endpoint | Middlewares | Descripcion | Acceso |
|---|---|---|---|---|
| POST | `/review-votes/:reviewId/vote` | `verifyJWT` | Votar una resena (util/no util) | Autenticado |
| DELETE | `/review-votes/:reviewId/vote` | `verifyJWT` | Eliminar voto | Autenticado |
| GET | `/review-votes/:reviewId/stats` | - | Ver estadisticas de votos | Publico |
| GET | `/review-votes/:reviewId/my-vote` | `verifyJWT` | Ver mi voto en una resena | Autenticado |
| GET | `/review-votes/my-votes` | `verifyJWT` | Ver todas mis resenas votadas | Autenticado |

## Sistema de Roles

Los roles se definen en `roles.json` y se validan mediante middlewares en `src/middlewares/verifiedRole.js`.

| ID | Rol | Descripcion | Permisos |
|---|---|---|---|
| 1 | `admin` | Administrador del sistema | Acceso completo a todos los recursos |
| 2 | `moderator` | Moderador de contenido | Gestion de usuarios y contenido |
| 3 | `guest` | Usuario invitado | Acceso limitado de solo lectura |
| 4 | `user` | Usuario estandar | Acceso a funciones basicas (reservas, resenas) |

### Middlewares de Roles

```javascript
// Solo admin
verifyAdmin

// Admin o moderator
verifyAdminOrModerator

// Cualquier usuario autenticado con rol valido
verifyAnyRole

// Roles personalizados
verifyRole(['admin', 'moderator'])
```

## Middlewares de Seguridad

### Autenticacion JWT (`auth.middleware.js`)
- Extrae token Bearer del header `Authorization`
- Verifica token con `process.env.TOKEN_SECRET`
- Busca usuario en BD y adjunta a `req.user`
- Maneja `JsonWebTokenError` y `TokenExpiredError`

### Rate Limiting (`rateLimit.middleware.js`)
- Maximo 5 intentos de login por email en ventana de 15 minutos
- Retorna HTTP 429 con tiempo restante
- Limpieza automatica cada hora
- Login exitoso limpia intentos del email

### Validaciones (`validation.middleware.js`)
- `validateUserData`: Valida email, contrasena (min 6 chars), genero, nombres
- `validateLoginData`: Valida email y contrasena requeridos
- `validateHotelData`: Valida nombre, descripcion, precio, coordenadas, rating
- `validateImageData`: Valida URL de imagen y hotelId
- Bloqueo de asignacion de rol en registro publico

### Error Handling (`utils/`)
- Clases de error personalizadas: `AppError`, `NotFoundError` (404), `ValidationError` (400), `UnauthorizedError` (401), `ForbiddenError` (403), `ConflictError` (409)
- Handler global que captura errores de Sequelize, foreign keys y errores custom
- Wrapper `catchError` para controladores async

## Testing

### Configuracion

- **Framework**: Jest 30.2.0 + Supertest 7.1.4
- **Timeout**: 30 segundos por test
- **Ejecucion**: Serial (maxWorkers: 1) para evitar conflictos de BD
- **Pre-test**: Resetea automaticamente la BD con `reset:migrate`

### Cobertura de Tests (~99 Tests)

| Componente | Archivo | Tests | Estado |
|---|---|---|---|
| **Bcrypt Encryption** | `bcrypt.test.js` | 9 | Passing |
| **Booking System** | `booking.test.js` | 8 | Passing |
| **City Management** | `city.test.js` | 5 | Passing |
| **Hotel Management** | `hotel.test.js` | 8 | Passing |
| **Image Management** | `image.test.js` | 9 | Passing |
| **Review System** | `review.test.js` | 9 | Passing |
| **Review Vote System** | `review-vote.test.js` | ~13 | Passing |
| **User Management** | `user.test.js` | 7 | Passing |
| **Middlewares Unit** | `middlewares.unit.test.js` | 15 | Passing |
| **Role System** | `roles.test.js` | 10 | Passing |
| **Rate Limiting** | `rateLimit.timers.test.js` | 8 | Passing |

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Tests de review-votes solamente
npm run test:review-votes

# Tests especificos por nombre
npm test -- --testNamePattern="User"

# Modo watch
npm test -- --watch

# Con cobertura
npm test -- --coverage
```

## Despliegue en Vercel

El proyecto esta configurado para despliegue serverless en Vercel con Neon PostgreSQL.

### Configuracion

El archivo `vercel.json` configura:
- Build desde `src/server.js` con `@vercel/node`
- Todas las rutas dirigidas a `src/server.js`

### Pasos para desplegar

1. Crear una base de datos en [Neon PostgreSQL](https://neon.tech)
2. Configurar variables de entorno en Vercel:
   - `NODE_ENV` = `production`
   - `PORT` = `8080`
   - `POSTGRES_DATABASE` = Tu URL de Neon PostgreSQL
   - `JWT_SECRET` = Tu secreto de produccion
   - `TOKEN_EXPIRES_IN` = `1d`
3. Desplegar via Vercel Dashboard o CLI
4. Ejecutar migraciones manualmente despues del primer deploy

### Archivos excluidos del deploy

Ver `.vercelignore`: node_modules, .env, tests, coverage, jest.config.js

## Comandos Sequelize CLI

### Generar modelos

```bash
npx sequelize model:generate --name ModelName --attributes field1:string,field2:integer
```

### Migraciones

```bash
# Ejecutar migraciones
npx sequelize db:migrate

# Revertir ultima migracion
npx sequelize db:migrate:undo

# Revertir todas las migraciones
npx sequelize db:migrate:undo:all

# Crear nueva migracion
npx sequelize migration:generate --name migration-name
```

### Seeders

```bash
# Generar seeder
npx sequelize-cli seed:generate --name seeder-name

# Ejecutar seeders
npx sequelize db:seed:all

# Revertir seeders
npx sequelize db:seed:undo:all
```

## Solucion de Problemas

### Error: "ECONNREFUSED 127.0.0.1:5433"

PostgreSQL no esta ejecutandose. Inicia el servicio:

```bash
# Windows
net start postgresql-x64-13

# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql
```

### Error: "relation does not exist"

No se han ejecutado las migraciones:

```bash
npx sequelize db:migrate
```

### Error: "JWT malformed"

Verifica que el token se envie correctamente en el header:

```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

### Error: "Please install mysql2 package manually"

El proyecto usa PostgreSQL, no MySQL. Si aparece este error, verifica que `pg` y `pg-hstore` esten instalados:

```bash
npm install pg pg-hstore
```

### Error: "SASL: SCRAM-SERVER-FIRST-MESSAGE"

Verifica las credenciales en la variable de entorno `DATABASE_URL`.

## Contribucion

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: Amazing feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto esta bajo la Licencia **ISC**.

## Autor

**Paul - Node.js Developer**

- GitHub: [@Node-js-paul](https://github.com/Node-js-paul)
- Repositorio: [work-final-gen39bookApp](https://github.com/Node-js-paul/work-final-gen39bookApp)
