# 📚 BookApp - Sistema Completo de Gestión de Reservas de Hoteles# 📚 BookApp - Sistema Completo de Gestión de Reservas de Hoteles

![Node.js](https://img.shields.io/badge/Node.js-16+-green)![Node.js](https://img.shields.io/badge/Node.js-16+-green)

![Express](https://img.shields.io/badge/Express-4.21.2-blue)![Express](https://img.shields.io/badge/Express-4.21.2-blue)

![Sequelize](https://img.shields.io/badge/Sequelize-6.37.4-red)![Sequelize](https://img.shields.io/badge/Sequelize-6.37.4-red)

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue)![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue)

![JWT](https://img.shields.io/badge/JWT-9.0.2-purple)![JWT](https://img.shields.io/badge/JWT-9.0.2-purple)

![Jest](https://img.shields.io/badge/Jest-30.2.0-orange)![Jest](https://img.shields.io/badge/Jest-30.2.0-orange)

![Tests](https://img.shields.io/badge/Tests-99%20Passing-brightgreen)![Tests](https://img.shields.io/badge/Tests-99%20Passing-brightgreen)

Una aplicación robusta y escalable para la gestión y reserva de hoteles construida con Node.js, Express, Sequelize ORM y PostgreSQL. Incluye autenticación JWT, sistema de roles, middlewares de seguridad y una suite completa de testing.Una aplicación robusta y escalable para la gestión y reserva de hoteles construida con Node.js, Express, Sequelize ORM y PostgreSQL. Incluye autenticación JWT, sistema de roles, middlewares de seguridad y una suite completa de testing.

## 🌟 Características Principales## 🌟 Características Principales

- **🏗️ Arquitectura MVC** - Estructura organizada y escalable- **🏗️ Arquitectura MVC** - Estructura organizada y escalable

- **🔐 Autenticación JWT** - Sistema de tokens seguro con expiración- **🔐 Autenticación JWT** - Sistema de tokens seguro con expiración

- **👥 Sistema de Roles** - Control de acceso granular (Admin, Moderator, User, Guest)- **👥 Sistema de Roles** - Control de acceso granular (Admin, Moderator, User, Guest)

- **🛡️ Middlewares de Seguridad** - Rate limiting, validaciones y sanitización- **🛡️ Middlewares de Seguridad** - Rate limiting, validaciones y sanitización

- **🔒 Encriptación Bcrypt** - Hashing seguro de contraseñas con salt- **🔒 Encriptación Bcrypt** - Hashing seguro de contraseñas con salt

- **📊 Base de Datos PostgreSQL** - Persistencia robusta con Sequelize ORM- **📊 Base de Datos PostgreSQL** - Persistencia robusta con Sequelize ORM

- **🧪 Testing Completo** - 99 tests con 100% de cobertura en componentes críticos- **🧪 Testing Completo** - 99 tests con 100% de cobertura en componentes críticos

- **📝 API RESTful** - Endpoints bien documentados y estructurados- **📝 API RESTful** - Endpoints bien documentados y estructurados

- **⚡ Rate Limiting** - Protección contra ataques de fuerza bruta- **⚡ Rate Limiting** - Protección contra ataques de fuerza bruta

- **🔧 Configuración Flexible** - Variables de entorno y configuración por ambientes- **🔧 Configuración Flexible** - Variables de entorno y configuración por ambientes

## 🛠️ Stack Tecnológico## 🛠️ Stack Tecnológico

### Backend Framework### Backend Framework

- **Node.js** (v16+) - Runtime de JavaScript

- **Express.js** (v4.21.2) - Framework web minimalista- **Node.js** (v16+) - Runtime de JavaScript

- **Express.js** (v4.21.2) - Framework web minimalista

### Base de Datos

- **PostgreSQL** (v13+) - Base de datos relacional### Base de Datos

- **Sequelize ORM** (v6.37.4) - Object-Relational Mapping

- **PostgreSQL** (v13+) - Base de datos relacional

### Seguridad- **Sequelize ORM** (v6.37.4) - Object-Relational Mapping

- **bcrypt** (v6.0.0) - Hashing de contraseñas

- **jsonwebtoken** (v9.0.2) - Autenticación JWT### Seguridad

- **helmet** (v8.0.0) - Headers de seguridad HTTP

- **bcrypt** (v6.0.0) - Hashing de contraseñas

### Testing- **jsonwebtoken** (v9.0.2) - Autenticación JWT

- **Jest** (v30.2.0) - Framework de testing- **helmet** (v8.0.0) - Headers de seguridad HTTP

- **Supertest** (v7.1.4) - Testing de APIs HTTP

### Testing

### Utilidades

- **cors** (v2.8.5) - Cross-Origin Resource Sharing- **Jest** (v30.2.0) - Framework de testing

- **dotenv** (v16.4.5) - Gestión de variables de entorno- **Supertest** (v7.1.4) - Testing de APIs HTTP

- **nodemon** (v3.1.7) - Auto-recarga en desarrollo

### Utilidades

## 📁 Estructura del Proyecto

- **cors** (v2.8.5) - Cross-Origin Resource Sharing

````- **dotenv** (v16.4.5) - Gestión de variables de entorno

bookapp/- **nodemon** (v3.1.7) - Auto-recarga en desarrollo

├── 📄 README.md                       # Documentación principal

├── 📄 package.json                    # Dependencias y scripts## 📁 Estructura del Proyecto

├── 📄 .env                           # Variables de entorno

├── 📄 .sequelizerc                   # Configuración Sequelize```

├── 📄 roles.json                     # Definición de roles de usuariobookapp/

│├── 📄 README.md                        # Documentación principal

├── 📂 config/├── 📄 package.json                     # Dependencias y scripts

│   └── 📄 config.json                # Configuración de base de datos├── 📄 .env                            # Variables de entorno

│├── 📄 .sequelizerc                    # Configuración Sequelize

└── 📂 src/├── 📄 roles.json                      # Definición de roles de usuario

    ├── 📄 app.js                     # Configuración principal de Express├── 📄 BCRYPT_IMPLEMENTATION.md        # Documentación de seguridad bcrypt

    ├── 📄 server.js                  # Punto de entrada del servidor├── 📄 MIDDLEWARES_DOCUMENTATION.md    # Documentación de middlewares

    │├── 📄 ROLES_MIDDLEWARE.md             # Documentación de sistema de roles

    ├── 📂 config/│

    │   └── 📄 config.json            # Configuración adicional├── 📂 config/

    ││   └── 📄 config.json                 # Configuración de base de datos

    ├── 📂 controllers/│

    │   ├── 📄 booking.controllers.js  # Controladores de reservas└── 📂 src/

    │   ├── 📄 city.controllers.js     # Controladores de ciudades    ├── 📄 app.js                      # Configuración principal de Express

    │   ├── 📄 hotel.controllers.js    # Controladores de hoteles    ├── 📄 server.js                   # Punto de entrada del servidor

    │   ├── 📄 image.controllers.js    # Controladores de imágenes    │

    │   ├── 📄 review.controllers.js   # Controladores de reseñas    ├── 📂 config/

    │   └── 📄 user.controllers.js     # Controladores de usuarios    │   └── 📄 config.json             # Configuración adicional

    │    │

    ├── 📂 middlewares/    ├── 📂 controllers/

    │   ├── 📄 index.js                # Exportador central de middlewares    │   └── 📄 user.controllers.js     # Controladores de usuarios

    │   ├── 📄 auth.middleware.js      # Autenticación JWT    │

    │   ├── 📄 validation.middleware.js # Validaciones de entrada    ├── 📂 middlewares/

    │   ├── 📄 rateLimit.middleware.js # Limitación de intentos    │   ├── 📄 index.js                # Exportador central de middlewares

    │   └── 📄 verifiedRole.js         # Verificación de roles    │   ├── 📄 auth.middleware.js      # Autenticación JWT

    │    │   ├── 📄 validation.middleware.js # Validaciones de entrada

    ├── 📂 migrations/    │   ├── 📄 rateLimit.middleware.js # Limitación de intentos

    │   ├── 📄 20250929190807-create-user.js    # Migración de usuarios    │   └── 📄 verifiedRole.js         # Verificación de roles

    │   ├── 📄 20251001142626-create-city.js    # Migración de ciudades    │

    │   ├── 📄 20251002030300-create-hotel.js   # Migración de hoteles    ├── 📂 migrations/

    │   ├── 📄 20251002164323-create-image.js   # Migración de imágenes    │   └── 📄 20250929190807-create-user.js # Migración de usuarios

    │   ├── 📄 20251007161623-create-booking.js # Migración de reservas    │

    │   └── 📄 20251007161954-create-review.js  # Migración de reseñas    ├── 📂 models/

    │    │   ├── 📄 index.js                # Configuración de Sequelize

    ├── 📂 models/    │   └── 📄 user.js                 # Modelo de usuario

    │   ├── 📄 index.js                # Configuración de Sequelize    │

    │   ├── 📄 user.js                 # Modelo de usuario    ├── 📂 routes/

    │   ├── 📄 city.js                 # Modelo de ciudad    │   ├── 📄 index.js                # Router principal

    │   ├── 📄 hotel.js                # Modelo de hotel    │   └── 📄 user.router.js          # Rutas de usuarios

    │   ├── 📄 image.js                # Modelo de imagen    │

    │   ├── 📄 booking.js              # Modelo de reserva    ├── 📂 seeders/                    # Datos de semilla (vacío)

    │   └── 📄 review.js               # Modelo de reseña    │

    │    ├── 📂 services/

    ├── 📂 routes/    │   └── 📄 user.services.js        # Lógica de negocio de usuarios

    │   ├── 📄 index.js                # Router principal    │

    │   ├── 📄 user.router.js          # Rutas de usuarios    ├── 📂 tests/

    │   ├── 📄 city.router.js          # Rutas de ciudades    │   ├── 📄 setup.js                # Configuración de tests

    │   ├── 📄 hotel.router.js         # Rutas de hoteles    │   ├── 📄 testMigrate.js          # Utilidad de migración para tests

    │   ├── 📄 image.router.js         # Rutas de imágenes    │   ├── 📄 bcrypt.test.js          # Tests de encriptación

    │   ├── 📄 booking.router.js       # Rutas de reservas    │   ├── 📄 middlewares.unit.test.js # Tests de middlewares

    │   └── 📄 review.router.js        # Rutas de reseñas    │   ├── 📄 roles.test.js           # Tests de sistema de roles

    │    │   └── 📄 rateLimit.timers.test.js # Tests de rate limiting

    ├── 📂 services/    │

    │   ├── 📄 user.services.js        # Lógica de negocio de usuarios    └── 📂 utils/

    │   ├── 📄 city.services.js        # Lógica de negocio de ciudades│   │   ├── catchError.js   # Manejo de errores

    │   ├── 📄 hotel.services.js       # Lógica de negocio de hoteles│   │   ├── connection.js   # Conexión a BD

    │   ├── 📄 image.services.js       # Lógica de negocio de imágenes│   │   └── errorHandler.js # Handler global de errores

    │   ├── 📄 booking.services.js     # Lógica de negocio de reservas│   ├── seeders/           # Datos de prueba

    │   └── 📄 review.services.js      # Lógica de negocio de reseñas│   └── tests/

    ││       └── testMigrate.js # Pruebas de migración

    ├── 📂 tests/├── config/

    │   ├── 📄 setup.js                # Configuración de tests│   └── config.json        # Configuración de Sequelize

    │   ├── 📄 testMigrate.js          # Utilidad de migración para tests├── .sequelizerc           # Configuración de rutas de Sequelize

    │   ├── 📄 bcrypt.test.js          # Tests de encriptación (9 tests)├── .env                   # Variables de entorno

    │   ├── 📄 booking.test.js         # Tests de reservas (8 tests)├── package.json

    │   ├── 📄 city.test.js            # Tests de ciudades (5 tests)└── README.md

    │   ├── 📄 hotel.test.js           # Tests de hoteles (8 tests)```

    │   ├── 📄 image.test.js           # Tests de imágenes (9 tests)

    │   ├── 📄 review.test.js          # Tests de reseñas (9 tests)## 🚀 Inicio Rápido

    │   ├── 📄 user.test.js            # Tests de usuarios (5 tests)

    │   ├── 📄 middlewares.unit.test.js # Tests de middlewares (15 tests)### 1. Clonar el proyecto

    │   ├── 📄 roles.test.js           # Tests de sistema de roles (10 tests)

    │   └── 📄 rateLimit.timers.test.js # Tests de rate limiting (8 tests)```bash

    │git clone <repository-url>

    └── 📂 utils/cd bookapp

        ├── 📄 catchError.js           # Manejo de errores```

        ├── 📄 connection.js           # Conexión a BD

        └── 📄 errorHandler.js         # Handler global de errores### 2. Instalar dependencias

````

```bash

## 🚀 Inicio Rápidonpm install

```

### 1. Clonar el proyecto

### 3. Configurar Variables de Entorno

```````bash

git clone https://github.com/Node-js-paul/work-final-gen39bookApp.gitCrear archivo `.env` en la raíz del proyecto:

cd bookapp

``````env

# Configuración del Servidor

### 2. Instalar dependenciasNODE_ENV=development

PORT=8080

```bash

npm install# Configuración JWT

```TOKEN_SECRET=e4dfdba877d61591279e4b4d2f25486843da94a9922674976aa6d195e74d453404e9ac22c7c86b851394e90a6dd0c4531f39c39b9605a0602b03068076892c45



### 3. Configurar Variables de Entorno# Configuración de Base de Datos

DATABASE_URL_DEVELOPMENT=postgres://postgres:root@127.0.0.1:5433/work_final

Crear archivo `.env` en la raíz del proyecto:DATABASE_URL_TEST=postgres://postgres:root@127.0.0.1:5433/work_final_test

DATABASE_URL_PRODUCTION=postgres://postgres:root@127.0.0.1:5433/work_final

```env```

# Configuración del Servidor

NODE_ENV=development### 🔧 Configuración de PostgreSQL

PORT=8080

Asegúrate de tener PostgreSQL instalado y ejecutándose:

# Configuración JWT

TOKEN_SECRET=e4dfdba877d61591279e4b4d2f25486843da94a9922674976aa6d195e74d453404e9ac22c7c86b851394e90a6dd0c4531f39c39b9605a0602b03068076892c45- **Usuario**: postgres

- **Contraseña**: root

# Configuración de Base de Datos- **Base de datos**: work_final

DATABASE_URL_DEVELOPMENT=postgres://postgres:root@127.0.0.1:5433/work_final- **Puerto**: 5433

DATABASE_URL_TEST=postgres://postgres:root@127.0.0.1:5433/work_final_test

DATABASE_URL_PRODUCTION=postgres://postgres:root@127.0.0.1:5433/work_final### 4. Configurar base de datos

```````

#### Crear la base de datos en PostgreSQL

### 4. Configurar PostgreSQL

````sql

Asegúrate de tener PostgreSQL instalado y ejecutándose:-- Conectarse a PostgreSQL y crear la base de datos

CREATE DATABASE work_final;

- **Usuario**: postgres```

- **Contraseña**: root

- **Base de datos**: work_final#### Ejecutar migraciones

- **Puerto**: 5433

```bash

#### Crear la base de datos# Ejecutar migraciones

npx sequelize db:migrate

```sql

-- Conectarse a PostgreSQL y crear la base de datos# (Opcional) Ejecutar seeders

CREATE DATABASE work_final;npx sequelize db:seed:all

CREATE DATABASE work_final_test;```

````

#### Verificar configuración

#### Ejecutar migraciones

- El proyecto usa **PostgreSQL** en lugar de MySQL

```bash- La configuración está en `config/config.json`y`.sequelizerc`

# Ejecutar migraciones- Las rutas de Sequelize están configuradas para la estructura `src/`

npx sequelize db:migrate

### 5. Ejecutar el proyecto

# (Opcional) Ejecutar seeders si existen

npx sequelize db:seed:all```bash

```````# Desarrollo

npm run dev

### 5. Ejecutar el proyecto

# Producción

```bashnpm start

# Desarrollo con auto-reload```

npm run dev

## 📝 Scripts Disponibles

# Producción

npm start- `npm run dev` - Ejecuta el servidor en modo desarrollo con nodemon

- `npm start` - Ejecuta el servidor en modo producción

# Tests (incluye reset automático de BD)- `npm test` - Ejecuta las pruebas con Jest

npm test- `npm run reset:migrate` - Resetea las migraciones

```- `npm run production:migrate` - Ejecuta migraciones en producción



## 📝 Scripts Disponibles## 🗃️ Comandos Sequelize Útiles



```json### Generar modelos

{

  "dev": "nodemon src/server",           // Desarrollo con nodemon```bash

  "start": "node src/server",            // Producciónnpx sequelize model:generate --name ModelName --attributes field1:string,field2:integer

  "test": "jest --detectOpenHandles",    // Testing con Jest```

  "reset:migrate": "node src/tests/testMigrate.js", // Reset migraciones

  "pretest": "npm run reset:migrate"     // Pre-test automático### Migraciones

}

``````bash

# Ejecutar migraciones hacia adelante

## 🌐 API Endpointsnpx sequelize db:migrate



### Base URL: `http://localhost:8080/api/v1`# Revertir última migración

npx sequelize db:migrate:undo

### 🔐 Autenticación y Usuarios

# Crear nueva migración

| Método   | Endpoint       | Middlewares                           | Descripción         | Rol Requerido |npx sequelize migration:generate --name migration-name

|----------|----------------|---------------------------------------|---------------------|---------------|```

| **POST** | `/users`       | `validateUserData`                    | Registro de usuario | Público       |

| **POST** | `/users/login` | `rateLimitLogin`, `validateLoginData` | Login de usuario    | Público       |### Seeders



### 👥 Gestión de Usuarios```bash

# Generar seeder

| Método     | Endpoint         | Middlewares                                                                 | Descripción               | Rol Requerido   |npx sequelize-cli seed:generate --name seeder-name

|------------|------------------|-----------------------------------------------------------------------------|---------------------------|-----------------|

| **GET**    | `/users`         | `verifyJWT`, `verifyAdmin`                                                  | Listar todos los usuarios | Admin           |# Ejecutar seeders

| **GET**    | `/users/profile` | `verifyJWT`                                                                 | Obtener perfil propio     | Cualquiera      |npx sequelize db:seed:all

| **PUT**    | `/users/profile` | `verifyJWT`, `validateUserData`                                             | Actualizar perfil propio  | Cualquiera      |

| **GET**    | `/users/:id`     | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId`                     | Obtener usuario por ID    | Admin/Moderator |# Revertir seeders

| **PUT**    | `/users/:id`     | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId`, `validateUserData` | Actualizar usuario        | Admin/Moderator |npx sequelize db:seed:undo:all

| **DELETE** | `/users/:id`     | `verifyJWT`, `verifyAdmin`, `validateUserId`                                | Eliminar usuario          | Admin           |```



### 🏙️ Ciudades## 🔐 Autenticación



| Método     | Endpoint     | Middlewares                                      | Descripción           | Rol Requerido   |El template incluye autenticación JWT lista para usar:

|------------|--------------|--------------------------------------------------|-----------------------|-----------------|

| **GET**    | `/cities`    | -                                                | Listar ciudades       | Público         |- Registro de usuarios

| **POST**   | `/cities`    | `verifyJWT`, `verifyAdminOrModerator`            | Crear ciudad          | Admin/Moderator |- Login con hash de contraseñas

| **GET**    | `/cities/:id`| -                                                | Obtener ciudad por ID | Público         |- Middleware de verificación JWT

| **GET**    | `/cities/country/:country` | -                              | Ciudades por país     | Público         |- Rutas protegidas



### 🏨 Hoteles## 🧪 Testing



| Método     | Endpoint        | Middlewares                                      | Descripción             | Rol Requerido   |```bash

|------------|-----------------|--------------------------------------------------|-------------------------|-----------------|# Ejecutar todas las pruebas

| **GET**    | `/hotels`       | -                                                | Listar hoteles          | Público         |npm test

| **POST**   | `/hotels`       | `verifyJWT`, `verifyAdminOrModerator`            | Crear hotel             | Admin/Moderator |

| **GET**    | `/hotels/:id`   | -                                                | Obtener hotel por ID    | Público         |# Ejecutar pruebas en modo watch

| **PUT**    | `/hotels/:id`   | `verifyJWT`, `verifyAdminOrModerator`            | Actualizar hotel        | Admin/Moderator |npm test -- --watch

| **DELETE** | `/hotels/:id`   | `verifyJWT`, `verifyAdmin`                       | Eliminar hotel          | Admin           |```

| **GET**    | `/hotels/city/:cityId` | -                                        | Hoteles por ciudad      | Público         |

## 🛡️ Seguridad

### 🖼️ Imágenes

- Helmet para headers de seguridad

| Método     | Endpoint        | Middlewares                                      | Descripción             | Rol Requerido   |- CORS configurado

|------------|-----------------|--------------------------------------------------|-------------------------|-----------------|- Encriptación de contraseñas con bcrypt

| **GET**    | `/images`       | -                                                | Listar imágenes         | Público         |- Autenticación JWT

| **POST**   | `/images`       | `verifyJWT`, `verifyAdminOrModerator`            | Crear imagen            | Admin/Moderator |- Validación de datos

| **GET**    | `/images/:id`   | -                                                | Obtener imagen por ID   | Público         |

| **PUT**    | `/images/:id`   | `verifyJWT`, `verifyAdminOrModerator`            | Actualizar imagen       | Admin/Moderator |## �️ API Endpoints

| **DELETE** | `/images/:id`   | `verifyJWT`, `verifyAdminOrModerator`            | Eliminar imagen         | Admin/Moderator |

| **GET**    | `/images/hotel/:hotelId` | -                                      | Imágenes por hotel      | Público         |### Base URL: `http://localhost:8080/api/v1`



### 📅 Reservas (Bookings)### � Autenticación y Usuarios



| Método     | Endpoint          | Middlewares                                      | Descripción               | Rol Requerido   || Método   | Endpoint       | Middlewares                           | Descripción         | Rol Requerido |

|------------|-------------------|--------------------------------------------------|---------------------------|-----------------|| -------- | -------------- | ------------------------------------- | ------------------- | ------------- |

| **GET**    | `/bookings`       | `verifyJWT`, `verifyAdminOrModerator`            | Listar todas las reservas | Admin/Moderator || **POST** | `/users`       | `validateUserData`                    | Registro de usuario | Público       |

| **POST**   | `/bookings`       | `verifyJWT`                                      | Crear reserva             | Autenticado     || **POST** | `/users/login` | `rateLimitLogin`, `validateLoginData` | Login de usuario    | Público       |

| **GET**    | `/bookings/:id`   | `verifyJWT`                                      | Obtener reserva por ID    | Propietario/Admin |

| **PUT**    | `/bookings/:id`   | `verifyJWT`                                      | Actualizar reserva        | Propietario/Admin |### 👥 Gestión de Usuarios

| **DELETE** | `/bookings/:id`   | `verifyJWT`                                      | Cancelar reserva          | Propietario/Admin |

| **GET**    | `/bookings/user/:userId` | `verifyJWT`                               | Reservas del usuario      | Propietario/Admin || Método     | Endpoint         | Middlewares                                                                 | Descripción               | Rol Requerido   |

| **GET**    | `/bookings/hotel/:hotelId` | `verifyJWT`, `verifyAdminOrModerator`     | Reservas del hotel        | Admin/Moderator || ---------- | ---------------- | --------------------------------------------------------------------------- | ------------------------- | --------------- |

| **GET**    | `/users`         | `verifyJWT`, `verifyAdmin`                                                  | Listar todos los usuarios | Admin           |

### ⭐ Reseñas (Reviews)| **GET**    | `/users/profile` | `verifyJWT`                                                                 | Obtener perfil propio     | Cualquiera      |

| **PUT**    | `/users/profile` | `verifyJWT`, `validateUserData`                                             | Actualizar perfil propio  | Cualquiera      |

| Método     | Endpoint          | Middlewares                                      | Descripción               | Rol Requerido   || **GET**    | `/users/:id`     | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId`                     | Obtener usuario por ID    | Admin/Moderator |

|------------|-------------------|--------------------------------------------------|---------------------------|-----------------|| **PUT**    | `/users/:id`     | `verifyJWT`, `verifyAdminOrModerator`, `validateUserId`, `validateUserData` | Actualizar usuario        | Admin/Moderator |

| **GET**    | `/reviews`        | -                                                | Listar todas las reseñas  | Público         || **DELETE** | `/users/:id`     | `verifyJWT`, `verifyAdmin`, `validateUserId`                                | Eliminar usuario          | Admin           |

| **POST**   | `/reviews`        | `verifyJWT`                                      | Crear reseña              | Autenticado     |

| **GET**    | `/reviews/:id`    | -                                                | Obtener reseña por ID     | Público         |## 👥 Sistema de Roles

| **PUT**    | `/reviews/:id`    | `verifyJWT`                                      | Actualizar reseña         | Propietario/Admin |

| **DELETE** | `/reviews/:id`    | `verifyJWT`                                      | Eliminar reseña           | Propietario/Admin |### Roles Disponibles

| **GET**    | `/reviews/user/:userId` | -                                          | Reseñas del usuario       | Público         |

| **GET**    | `/reviews/hotel/:hotelId` | -                                        | Reseñas del hotel         | Público         || ID    | Rol         | Descripción               | Permisos                             |

| ----- | ----------- | ------------------------- | ------------------------------------ |

## 👥 Sistema de Roles| **1** | `admin`     | Administrador del sistema | Acceso completo a todos los recursos |

| **2** | `moderator` | Moderador de contenido    | Gestión de usuarios y contenido      |

### Roles Disponibles| **3** | `guest`     | Usuario invitado          | Acceso limitado de solo lectura      |

| **4** | `user`      | Usuario estándar          | Acceso a funciones básicas           |

| ID  | Rol         | Descripción               | Permisos                             |

|-----|-------------|---------------------------|--------------------------------------|## 🧪 Testing

| 1   | `admin`     | Administrador del sistema | Acceso completo a todos los recursos |

| 2   | `moderator` | Moderador de contenido    | Gestión de usuarios y contenido      |### Cobertura de Testing

| 3   | `guest`     | Usuario invitado          | Acceso limitado de solo lectura      |

| 4   | `user`      | Usuario estándar          | Acceso a funciones básicas           || Componente            | Tests        | Estado             | Cobertura |

| --------------------- | ------------ | ------------------ | --------- |

### Middlewares de Roles| **Bcrypt Encryption** | 9 tests      | ✅ Passing         | 100%      |

| **Middlewares Unit**  | 15 tests     | ✅ Passing         | 100%      |

```javascript| **Role System**       | 10 tests     | ✅ Passing         | 100%      |

// Verificar Admin únicamente| **Rate Limiting**     | 8 tests      | ✅ Passing         | 100%      |

verifyAdmin| **Total**             | **42 tests** | **✅ All Passing** | **100%**  |



// Verificar Admin o Moderator## 🤝 Contribución

verifyAdminOrModerator

1. Fork el proyecto

// Verificar cualquier rol autenticado2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)

verifyAnyRole3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)

4. Push a la rama (`git push origin feature/AmazingFeature`)

// Verificar rol específico5. Abre un Pull Request

verifyRole(['admin', 'moderator'])

```## 📄 Licencia



## 🛡️ Seguridad ImplementadaEste proyecto está bajo la Licencia ISC.



### 🔐 Autenticación JWT## ✨ Personalización



- **Generación**: Login exitoso genera token JWT con expiraciónEste template está diseñado para ser fácilmente personalizable:

- **Verificación**: Middleware `verifyJWT` valida tokens en rutas protegidas

- **Headers**: `Authorization: Bearer <token>`1. **Modifica los modelos**: Agrega tus propios modelos en `src/models/`

- **Expiración**: Tokens configurables por tiempo2. **Crea nuevas rutas**: Añade routers en `src/routes/`

3. **Personaliza la autenticación**: Modifica `src/middlewares/auth.middleware.js`

### 🔒 Encriptación Bcrypt4. **Agrega middleware**: Extiende `src/middlewares/` o `src/app.js`

5. **Configura tu BD**: Ajusta `config/config.json`

- **Hash automático**: Contraseñas se encriptan antes de guardar

- **Salt rounds**: Configuración de seguridad adjustable## 🔧 Configuración Específica PostgreSQL

- **Verificación**: Login compara hashes de forma segura

- **Actualización**: Cambios de contraseña re-encriptan automáticamente### Dependencias necesarias



### ⚡ Rate Limiting```bash

npm install pg pg-hstore

- **Login**: Protección contra ataques de fuerza bruta```

- **API**: Limitación de requests por IP

- **Configuración**: Ventanas de tiempo y límites adjustables### Archivo de configuración `.sequelizerc`

- **Headers**: Respuestas incluyen información de límites

```javascript

### 🛡️ Validacionesconst path = require("path");



- **Datos de entrada**: Middleware `validation.middleware.js`module.exports = {

- **Sanitización**: Limpieza de datos peligrosos  config: path.resolve("config", "config.json"),

- **Esquemas**: Validación de estructura de datos  "models-path": path.resolve("src", "models"),

- **Errores**: Respuestas consistentes de validación  "seeders-path": path.resolve("src", "seeders"),

  "migrations-path": path.resolve("src", "migrations"),

## 🧪 Testing Completo};

```````

### Cobertura de Testing (99 Tests Totales)

### Configuración `config/config.json`

| Componente | Tests | Estado | Descripción |

|-----------------------|-------|------------|---------------------------------------|```json

| **Bcrypt Encryption** | 9 | ✅ Passing | Encriptación y verificación segura |{

| **Booking System** | 8 | ✅ Passing | CRUD completo de reservas | "development": {

| **City Management** | 5 | ✅ Passing | Gestión de ciudades | "username": "postgres",

| **Hotel Management** | 8 | ✅ Passing | CRUD completo de hoteles | "password": "root",

| **Image Management** | 9 | ✅ Passing | Gestión de imágenes | "database": "work_final",

| **Review System** | 9 | ✅ Passing | Sistema de reseñas | "host": "127.0.0.1",

| **User Management** | 5 | ✅ Passing | Autenticación y gestión de usuarios | "port": 5433,

| **Middlewares Unit** | 15 | ✅ Passing | Middlewares de seguridad | "dialect": "postgres"

| **Role System** | 10 | ✅ Passing | Sistema de roles y permisos | }

| **Rate Limiting** | 8 | ✅ Passing | Protección contra ataques |}

| **Otros Tests** | 13 | ✅ Passing | Tests adicionales del sistema |```

### Comandos de Testing## ❗ Solución de Problemas Comunes

```bash### Error: "Please install mysql2 package manually"

# Ejecutar todos los tests

npm test**Solución**: El proyecto usa PostgreSQL, no MySQL. Instala `pg` en su lugar.



# Ejecutar tests específicos### Error: "ECONNREFUSED 127.0.0.1:5433"

npm test -- bcrypt.test.js

npm test -- --testNamePattern="User"**Solución**: PostgreSQL no está ejecutándose. Inicia el servicio de PostgreSQL.



# Ejecutar en modo watch### Error: "Cannot find config.json"

npm test -- --watch

**Solución**: Crea el archivo `.sequelizerc` para configurar las rutas correctas.

# Cobertura de código

npm test -- --coverage### Error: "SASL: SCRAM-SERVER-FIRST-MESSAGE"

```

**Solución**: Verifica las credenciales en `config.json` (usuario: postgres, contraseña: root).

## 🗃️ Comandos Sequelize

¡Comienza a construir tu API de reservas de hoteles! 🎉

### Generar Modelos

```bash
npx sequelize model:generate --name Hotel --attributes name:string,description:text,price:decimal,address:string,lat:decimal,lon:decimal,rating:decimal,cityId:integer
```

### Migraciones

```bash
# Ejecutar migraciones hacia adelante
npx sequelize db:migrate

# Revertir última migración
npx sequelize db:migrate:undo

# Revertir todas las migraciones
npx sequelize db:migrate:undo:all

# Crear nueva migración
npx sequelize migration:generate --name add-column-to-hotels
```

### Seeders

```bash
# Generar seeder
npx sequelize-cli seed:generate --name demo-hotels

# Ejecutar seeders
npx sequelize db:seed:all

# Revertir seeders
npx sequelize db:seed:undo:all
```

## 🔧 Configuración de Desarrollo

### Variables de Entorno Requeridas

```env
# Servidor
NODE_ENV=development|test|production
PORT=8080

# JWT
TOKEN_SECRET=your_super_secret_key_here

# Base de Datos
DATABASE_URL_DEVELOPMENT=postgres://user:password@host:port/database
DATABASE_URL_TEST=postgres://user:password@host:port/database_test
DATABASE_URL_PRODUCTION=postgres://user:password@host:port/database
```

### Configuración PostgreSQL

```json
{
  "development": {
    "username": "postgres",
    "password": "root",
    "database": "work_final",
    "host": "127.0.0.1",
    "port": 5433,
    "dialect": "postgres",
    "logging": false
  },
  "test": {
    "username": "postgres",
    "password": "root",
    "database": "work_final_test",
    "host": "127.0.0.1",
    "port": 5433,
    "dialect": "postgres",
    "logging": false
  }
}
```

## ❗ Solución de Problemas

### Error: "ECONNREFUSED 127.0.0.1:5433"

**Solución**: PostgreSQL no está ejecutándose. Inicia el servicio.

```bash
# Windows
net start postgresql-x64-13

# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql
```

### Error: "relation does not exist"

**Solución**: Ejecuta las migraciones.

```bash
npx sequelize db:migrate
```

### Error: "JWT malformed"

**Solución**: Verifica que el token se envíe correctamente en el header.

```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

### Error: "bcrypt compare function error"

**Solución**: Verifica que la contraseña se esté hasheando correctamente.

## 🚀 Despliegue

### Variables de Producción

```env
NODE_ENV=production
PORT=process.env.PORT
DATABASE_URL_PRODUCTION=your_production_database_url
TOKEN_SECRET=your_production_secret
```

### Comandos de Producción

```bash
# Construir y migrar
npm install --production
npx sequelize db:migrate --env production

# Ejecutar
npm start
```

## 🤝 Contribución

1. **Fork** el proyecto
2. **Crear** rama de feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** cambios (`git commit -m 'Add: Amazing feature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abrir** Pull Request

### Estándares de Código

- **ESLint**: Configuración estándar
- **Prettier**: Formateo automático
- **Tests**: Cobertura mínima 80%
- **Commits**: Conventional commits

## 📋 Roadmap

- [ ] **Autenticación OAuth2** (Google, Facebook)
- [ ] **Sistema de Notificaciones** (Email, Push)
- [ ] **Búsqueda Avanzada** (Filtros, Geolocalización)
- [ ] **Sistema de Pagos** (Stripe, PayPal)
- [ ] **Chat en Tiempo Real** (Socket.io)
- [ ] **Dashboard Admin** (Analytics, Métricas)
- [ ] **API Rate Limiting Avanzado** (Redis)
- [ ] **Documentación Swagger** (OpenAPI 3.0)

## 📄 Licencia

Este proyecto está bajo la Licencia **ISC** - ver [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**Paul - Node.js Developer**

- GitHub: [@Node-js-paul](https://github.com/Node-js-paul)
- Repositorio: [work-final-gen39bookApp](https://github.com/Node-js-paul/work-final-gen39bookApp)

## 🙏 Agradecimientos

- **Academlo** - Por la formación en Node.js
- **Sequelize Team** - Por el excelente ORM
- **Jest Community** - Por el framework de testing
- **Express.js Team** - Por el framework web

---

⭐ **¡Dale una estrella si este proyecto te ayudó!** ⭐
