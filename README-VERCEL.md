# 🚀 Despliegue en Vercel - Guía Rápida para BookApp

## 📋 Resumen

Esta guía te ayudará a desplegar tu aplicación BookApp en Vercel con una base de datos PostgreSQL en Neon de forma rápida y eficiente.

## ⚡ Quick Start (5 minutos)

### 1. Preparar Base de Datos en Neon

```bash
# Ve a https://neon.tech
# 1. Crea una cuenta gratuita
# 2. Crea un nuevo proyecto
# 3. Copia la cadena de conexión PostgreSQL
```

### 2. Desplegar en Vercel

```bash
# Opción A: Desde la web
# 1. Ve a https://vercel.com
# 2. Click en "Add New Project"
# 3. Importa tu repositorio de GitHub
# 4. Configura las variables de entorno (ver abajo)
# 5. Click en "Deploy"

# Opción B: Desde CLI
npm i -g vercel
vercel login
vercel
```

### 3. Variables de Entorno

En **Vercel Dashboard → Settings → Environment Variables**, agrega:

```env
NODE_ENV=production
PORT=8080
POSTGRES_DATABASE=postgres://user:password@host.region.aws.neon.tech:5432/database?sslmode=require
JWT_SECRET=tu_secreto_jwt_super_seguro_de_64_caracteres_minimo
TOKEN_SECRET=tu_secreto_jwt_super_seguro_de_64_caracteres_minimo
TOKEN_EXPIRES_IN=1d
```

### 4. Ejecutar Migraciones

```powershell
# En tu máquina local, configura las variables de entorno
$env:POSTGRES_DATABASE="postgres://user:password@host:5432/database?sslmode=require"
$env:NODE_ENV="production"

# Ejecuta las migraciones
npx sequelize-cli db:migrate
```

### 5. ✅ Verificar Despliegue

```bash
# Tu app estará disponible en:
https://tu-proyecto.vercel.app

# Prueba los endpoints:
# GET  https://tu-proyecto.vercel.app/
# POST https://tu-proyecto.vercel.app/api/v1/users/login
# GET  https://tu-proyecto.vercel.app/api/v1/hotels
```

## 📁 Archivos de Configuración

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
.env.local
test-data
src/tests
coverage
*.test.js
jest.config.js
```

## 🔧 Configuración del Proyecto

### `src/server.js`

El archivo ya está configurado para detectar Vercel automáticamente:

```javascript
if (process.env.VERCEL) {
  module.exports = app; // Para Vercel
} else {
  // Para desarrollo local con migraciones
}
```

### `src/config/config.json`

La configuración de producción usa variables de entorno:

```json
{
  "production": {
    "use_env_variable": "POSTGRES_DATABASE",
    "dialect": "postgres",
    "dialectOptions": {
      "ssl": {
        "require": true,
        "rejectUnauthorized": false
      }
    }
  }
}
```

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"

```bash
# ✅ Verifica la cadena de conexión
# ✅ Asegúrate de incluir ?sslmode=require
# ✅ Verifica que Neon esté activo
```

### Error: "Tables not found"

```bash
# ✅ Ejecuta las migraciones manualmente
npx sequelize-cli db:migrate --env production
```

### Error: "Module not found"

```bash
# ✅ Verifica package.json
# ✅ Vuelve a desplegar
vercel --prod
```

## 📊 Monitoreo

### Ver Logs en Vercel

```
Dashboard → Tu Proyecto → Deployments → View Function Logs
```

### Ver Errores

```
Dashboard → Tu Proyecto → Analytics
```

## 🎯 Checklist de Despliegue

- [ ] Base de datos PostgreSQL creada en Neon
- [ ] Variables de entorno configuradas en Vercel
- [ ] Migraciones ejecutadas en la base de datos de producción
- [ ] Proyecto desplegado en Vercel
- [ ] Endpoints probados y funcionando
- [ ] Logs revisados sin errores críticos

## 🔒 Seguridad

⚠️ **IMPORTANTE:**

- ❌ NO incluyas credenciales en `vercel.json`
- ✅ USA solo variables de entorno para datos sensibles
- ✅ GENERA un JWT_SECRET único y seguro
- ✅ MANTÉN actualizado el token de Neon

## 📚 Recursos

- [Documentación Vercel](https://vercel.com/docs)
- [Neon PostgreSQL](https://neon.tech/docs)
- [Sequelize Migrations](https://sequelize.org/docs/v6/other-topics/migrations/)
- [Guía Completa](./VERCEL_DEPLOYMENT.md)

---

## 💡 Tips Adicionales

### Actualizar el Proyecto

```bash
# Haz push a GitHub, Vercel despliega automáticamente
git add .
git commit -m "Update feature"
git push origin main
```

### Revertir un Despliegue

```bash
# En Vercel Dashboard
Deployments → ... → Rollback
```

### Variables de Entorno Locales

```bash
# Copia .env.example a .env
cp .env.example .env

# Edita .env con tus valores locales
```

---

¿Problemas? Consulta [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) para la guía completa.
