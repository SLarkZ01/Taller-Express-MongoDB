# 🎬 Demo Películas - Documentación de la API

Bienvenido/a al proyecto Demo Películas. Este README documenta de forma simple las APIs disponibles, cómo ejecutar el proyecto y ejemplos de uso. Está en español y con emojis para hacerlo más visual. ✨

---

## 🧩 Resumen del proyecto

Esta es una API REST sencilla para gestionar películas. Está construida con Node.js, Express y MongoDB (Mongoose).

- Archivo de arranque: `index.js` (conexión a MongoDB y arranque del servidor)
- Aplicación Express: `app.js`
- Rutas: `routes/proyect.js`
- Controlador: `controllers/proyect.js`
- Modelo Mongoose: `models/proyect.js`

---

## ⚙️ Variables de entorno

- `PORT` - Puerto donde corre el servidor (por defecto: `3900`).
- `MONGO_URL` - URL de conexión a MongoDB (por defecto: `mongodb://localhost:27017/moviesdb`).

Puedes exportarlos en tu entorno o usar un archivo `.env` (no incluido aquí).

---

## ▶️ Cómo ejecutar y probar con Postman

1. Instala dependencias y ejecuta la aplicación (terminal genérico):

```bash
npm install
node index.js
```

2. El servidor por defecto queda en `http://localhost:3900`.

3. Probar la API con Postman (recomendado):

  - Importa la colección `postman_collection.json` incluida en la raíz del proyecto.
  - Crea una variable de entorno en Postman llamada `baseUrl` con valor `http://localhost:3900`.
  - Opcionalmente crea una variable `id` para usar en las requests que requieren `:id`.
  - Selecciona la request que quieras (Listar, Obtener, Crear, Actualizar, Eliminar) y pulsa "Send".

  Las peticiones de la colección usan `{{baseUrl}}/api/peliculas`.

---

## 🌐 Base URL

La API está montada bajo el prefijo:

`/api`

Por ejemplo: `http://localhost:3900/api/peliculas`

---

## 🚦 Contrato mínimo (inputs / outputs)

- Entrada (crear/actualizar): JSON en el body con campos:
  - `titulo` (string) - requerido al crear
  - `director` (string)
  - `año` (number)
  - `genero` (string)
  - `calificacion` (number)
  - `descripcion` (string)

- Salida: Respuestas JSON con estructura sencilla, por ejemplo:
  - { peliculas: [...] }
  - { pelicula: { ... } }
  - En errores: { mensaje: '...', error?: 'detalle' }

Códigos HTTP relevantes:
- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

---

## 📚 Endpoints

### 1) Listar películas
- Ruta: `GET /api/peliculas` 🟢
- Descripción: Devuelve todas las películas.
- Respuesta sample (200):

```json
{
  "peliculas": [
    {
      "_id": "64...",
      "titulo": "Ejemplo",
      "director": "Autor",
      "año": 2020,
      "genero": "Drama",
      "calificacion": 8,
      "descripcion": "...",
      "creado_en": "2025-10-02T00:00:00.000Z"
    }
  ]
}
```

En Postman: importa la colección y envía la request "Listar películas".

---

### 2) Obtener una película por ID
- Ruta: `GET /api/peliculas/:id` 🔎
- Descripción: Devuelve la película especificada por `id`.
- Respuestas:
  - 200: { pelicula: { ... } }
  - 400: si falta el id
  - 404: si no existe

En Postman: importa la colección y envía la request "Obtener película" rellenando la variable `id`.

---

### 3) Crear una película
- Ruta: `POST /api/peliculas` ➕
- Descripción: Crea una nueva película. `titulo` es obligatorio.
- Body (JSON):

```json
{
  "titulo": "Mi Pelicula",
  "director": "Alguien",
  "año": 2024,
  "genero": "Comedia",
  "calificacion": 7.5,
  "descripcion": "Descripción opcional"
}
```

- Respuesta (201): { pelicula: { ... } }
- Respuesta (400): si falta `titulo`.

En Postman: usa la request "Crear película", selecciona Body → raw → JSON y pega el JSON de ejemplo.

---

### 4) Actualizar una película
- Ruta: `PUT /api/peliculas/:id` 🔧
- Descripción: Actualiza los campos provistos de una película.
- Body (JSON): campos a modificar (pueden ser parciales).
- Respuesta 200: { pelicula: { ... } }
- Respuesta 404: si no se encuentra la película.

En Postman: usa la request "Actualizar película" y proporciona `id` y el body JSON con los cambios.

---

### 5) Eliminar una película
- Ruta: `DELETE /api/peliculas/:id` 🗑️
- Descripción: Elimina la película con el id dado.
- Respuesta 200: { pelicula: { ... } } (película eliminada)
- Respuesta 404: si no existe.

En Postman: usa la request "Eliminar película" y proporciona `id`.

---

## ⚠️ Casos de borde y errores comunes

- Crear sin `titulo` → 400 Bad Request (el controlador lo valida).
- ID inválido o no existente → 404 Not Found.
- Errores de conexión a MongoDB → proceso termina (ver `index.js`) o respuestas 500.

---
