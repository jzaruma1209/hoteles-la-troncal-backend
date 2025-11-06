# 🚀 Guía de Despliegue en Vercel - BookApp

## 📋 Pre-requisitos

1. Cuenta en [Vercel](https://vercel.com)
2. Cuenta en [Neon](https://neon.tech) u otro proveedor de PostgreSQL
3. Tu proyecto en GitHub

## 🔧 Configuración Paso a Paso

### 1. Preparar la Base de Datos

1. Ve a [Neon](https://neon.tech) y crea un proyecto
2. Copia la cadena de conexión PostgreSQL
3. Formato: `postgres://user:password@host:5432/database?sslmode=require`

### 2. Desplegar en Vercel

#### Opción A: Desde Vercel Dashboard

1. Ve a [vercel.com](https://vercel.com)
2. Click en "Add New Project"
3. Importa tu repositorio de GitHub
4. Configura las variables de entorno (ver abajo)
5. Click en "Deploy"

#### Opción B: Desde CLI

```bash
npm i -g vercel
vercel login
vercel
```

### 3. Variables de Entorno en Vercel

Ve a: **Project Settings → Environment Variables**

Agrega las siguientes variables:

```
NODE_ENV=production
PORT=8080
POSTGRES_DATABASE=postgres://user:password@host:5432/database?sslmode=require
JWT_SECRET=tu_secreto_jwt_super_seguro_aqui
TOKEN_EXPIRES_IN=1d
```

**⚠️ IMPORTANTE:** Asegúrate de agregar estas variables en:

- Production
- Preview (opcional)
- Development (opcional)

### 4. Ejecutar Migraciones

Las migraciones NO se ejecutan automáticamente en Vercel. Debes ejecutarlas manualmente:

#### Opción 1: Desde tu máquina local

```bash
# Configura la variable de entorno temporalmente
$env:POSTGRES_DATABASE="postgres://user:password@host:5432/database?sslmode=require"
npx sequelize-cli db:migrate
```

#### Opción 2: Crear un script de migración

```bash
# Conectarte a tu base de datos y ejecutar las migraciones manualmente
```

### 5. Verificar el Despliegue

1. Una vez desplegado, Vercel te dará una URL como: `https://tu-proyecto.vercel.app`
2. Prueba la API:
   - `https://tu-proyecto.vercel.app/` → Debería mostrar "Welcome to express!"
   - `https://tu-proyecto.vercel.app/api/v1/users` → Debería funcionar tu API

## 📝 Archivos de Configuración

### `vercel.json`

```json
{
  "version": 2,
  "builds": [
    {
      "src": "src/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/src/server.js"
    }
  ]
}
```

### `.vercelignore`

```
node_modules
.env
test-data
src/tests
coverage
*.test.js
jest.config.js
```

## 🐛 Solución de Problemas Comunes

### Error: "Cannot connect to database"

- ✅ Verifica que la variable `POSTGRES_DATABASE` esté configurada en Vercel
- ✅ Asegúrate de que incluya `?sslmode=require` al final
- ✅ Verifica que tu base de datos en Neon esté activa

### Error: "Tables not found"

- ✅ Ejecuta las migraciones manualmente (ver paso 4)

### Error: "Module not found"

- ✅ Verifica que todas las dependencias estén en `package.json`
- ✅ Ejecuta `npm install` localmente y vuelve a desplegar

### Error: "Function execution timeout"

- ✅ Vercel tiene un límite de 10s para funciones serverless
- ✅ Optimiza consultas lentas a la base de datos

## 🎯 Optimizaciones Recomendadas

1. **Caching**: Configura headers de cache para respuestas que no cambian
2. **Compresión**: Vercel ya comprime automáticamente
3. **Database Connection Pooling**: Usa conexiones eficientes a PostgreSQL
4. **Edge Network**: Vercel distribuye automáticamente en su CDN

## 📚 Recursos Adicionales

- [Documentación de Vercel](https://vercel.com/docs)
- [Neon PostgreSQL Docs](https://neon.tech/docs)
- [Sequelize CLI](https://sequelize.org/docs/v6/other-topics/migrations/)

## 🔒 Seguridad

- ❌ **NUNCA** incluyas credenciales en `vercel.json`
- ✅ Usa siempre variables de entorno para datos sensibles
- ✅ Mantén actualizado `JWT_SECRET` con un valor seguro y único
- ✅ Habilita HTTPS (Vercel lo hace automáticamente)

---

¿Tienes problemas? Revisa los logs en: **Vercel Dashboard → Tu Proyecto → Functions**
