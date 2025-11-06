# 🎯 Sistema de Votos para Reviews - Documentación

## 📋 Resumen

Se implementó un sistema de votos N:N entre Users y Reviews que permite a los usuarios marcar reviews como "útiles" o "no útiles".

---

## 🗂️ Archivos Creados

### 1. **Migración**

- `src/migrations/20251010000000-create-review-vote.js`
  - Crea tabla `ReviewVotes`
  - Índice único para evitar votos duplicados

### 2. **Modelo**

- `src/models/reviewvote.js`
  - Modelo ReviewVote con relaciones

### 3. **Servicio**

- `src/services/review-vote.services.js`
  - Lógica de negocio para votos

### 4. **Controlador**

- `src/controllers/review-vote.controllers.js`
  - Endpoints HTTP

### 5. **Router**

- `src/routes/review-vote.router.js`
  - Rutas de la API

---

## 🗄️ Estructura de la Tabla ReviewVotes

```sql
CREATE TABLE ReviewVotes (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  userId       INT NOT NULL,
  reviewId     INT NOT NULL,
  helpful      BOOLEAN NOT NULL DEFAULT true,
  createdAt    TIMESTAMP,
  updatedAt    TIMESTAMP,
  UNIQUE KEY unique_user_review_vote (userId, reviewId),
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewId) REFERENCES Reviews(id) ON DELETE CASCADE
);
```

---

## 🔗 Relaciones Agregadas

### Review Model

```javascript
// 1:N - Review tiene muchos votos
Review.hasMany(models.ReviewVote, {
  foreignKey: "reviewId",
  as: "votes",
});

// N:N - Review puede ser votada por muchos Users
Review.belongsToMany(models.User, {
  through: models.ReviewVote,
  foreignKey: "reviewId",
  otherKey: "userId",
  as: "voters",
});
```

### User Model

```javascript
// 1:N - User tiene muchos votos
User.hasMany(models.ReviewVote, {
  foreignKey: "userId",
  as: "reviewVotes",
});

// N:N - User puede votar muchas Reviews
User.belongsToMany(models.Review, {
  through: models.ReviewVote,
  foreignKey: "userId",
  otherKey: "reviewId",
  as: "votedReviews",
});
```

---

## 🌐 Endpoints Disponibles

### 1. **Votar una Review**

```http
POST /review-votes/:reviewId/vote
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "helpful": true  // true = útil, false = no útil
}

Response 200:
{
  "message": "Voto registrado",
  "vote": {
    "id": 1,
    "userId": 5,
    "reviewId": 10,
    "helpful": true
  }
}
```

### 2. **Eliminar Voto**

```http
DELETE /review-votes/:reviewId/vote
Authorization: Bearer {token}

Response 200:
{
  "message": "Voto eliminado"
}
```

### 3. **Ver Estadísticas de Votos**

```http
GET /review-votes/:reviewId/stats

Response 200:
{
  "reviewId": 10,
  "helpfulVotes": 47,
  "notHelpfulVotes": 3,
  "totalVotes": 50
}
```

### 4. **Verificar mi Voto**

```http
GET /review-votes/:reviewId/my-vote
Authorization: Bearer {token}

Response 200:
{
  "voted": true,
  "helpful": true
}
```

### 5. **Mis Reviews Votadas**

```http
GET /review-votes/my-votes
Authorization: Bearer {token}

Response 200:
[
  {
    "id": 1,
    "helpful": true,
    "review": {
      "id": 10,
      "comment": "Excelente hotel",
      "rating": 5,
      "user": { "firstName": "Juan" }
    }
  }
]
```

---

## 💡 Casos de Uso

### 1. Usuario vota una review como útil

```javascript
// POST /review-votes/10/vote
// Body: { "helpful": true }

// ✅ Se crea el voto
// ✅ Si ya votó, se actualiza
```

### 2. Mostrar contador de votos útiles

```javascript
// GET /review-votes/10/stats

// Frontend muestra:
// "47 personas encontraron útil esta reseña"
```

### 3. Evitar votos duplicados

```javascript
// Índice único: (userId, reviewId)
// ✅ Un usuario solo puede votar una vez por review
// ✅ Puede cambiar su voto (actualizar)
```

### 4. Usuario no puede votar su propia review

```javascript
// El servicio valida:
if (review.userId === userId) {
  throw new Error("No puedes votar tu propia review");
}
```

---

## 🎨 Ejemplo de Uso en Frontend

```javascript
// Mostrar review con votos
async function displayReview(reviewId) {
  const review = await fetch(`/reviews/${reviewId}`);
  const stats = await fetch(`/review-votes/${reviewId}/stats`);
  const myVote = await fetch(`/review-votes/${reviewId}/my-vote`);

  console.log({
    comment: review.comment,
    rating: review.rating,
    helpfulVotes: stats.helpfulVotes,
    userVoted: myVote.voted,
    userVoteHelpful: myVote.helpful,
  });
}

// Votar
async function voteReview(reviewId, helpful) {
  await fetch(`/review-votes/${reviewId}/vote`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ helpful }),
  });
}
```

---

## 🔒 Seguridad

- ✅ Todas las rutas de votación requieren autenticación (`verifyJWT`)
- ✅ Usuarios no pueden votar sus propias reviews
- ✅ Índice único previene votos duplicados
- ✅ CASCADE en foreign keys (si se borra user/review, se borran votos)

---

## 📊 Beneficios Implementados

✅ **UX Mejorada**: Reviews con más votos son más confiables  
✅ **Escalabilidad**: Fácil agregar badges, rankings  
✅ **Analytics**: Saber qué reviews son más útiles  
✅ **Engagement**: Usuarios interactúan más  
✅ **Calidad**: Contenido útil sube, spam baja

---

## 🚀 Próximos Pasos (Opcional)

1. **Ordenar reviews por utilidad**

```javascript
GET /reviews?hotelId=5&orderBy=helpful
```

2. **Badges para usuarios útiles**

```javascript
// Usuario con >100 votos útiles recibe badge
```

3. **Sistema de reputación**

```javascript
// Usuarios con reviews útiles tienen más credibilidad
```

---

## ✅ Checklist de Implementación

- [x] Migración creada y ejecutada
- [x] Modelo ReviewVote creado
- [x] Relaciones N:N agregadas en Review y User
- [x] Servicio con lógica de negocio
- [x] Controlador con endpoints
- [x] Router registrado
- [x] Validación de votos propios
- [x] Prevención de duplicados

---

## 🎯 Conclusión

El sistema está **100% funcional** y listo para usar. No rompe el código existente y agrega funcionalidades avanzadas para hacer tu app más escalable y profesional.
