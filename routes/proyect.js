'use strict'

var express = require('express');
var ProyectController = require('../controllers/proyect');

var router = express.Router();
// Endpoints de películas (coinciden con los métodos del controlador)
router.get('/peliculas', ProyectController.obtenerPeliculas);
router.get('/peliculas/:id', ProyectController.obtenerPelicula);
router.post('/peliculas', ProyectController.crearPelicula);
router.put('/peliculas/:id', ProyectController.actualizarPelicula);
router.delete('/peliculas/:id', ProyectController.eliminarPelicula);

module.exports = router;

