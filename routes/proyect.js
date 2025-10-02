'use strict'

var express = require('express');
var ProyectController = require('../controllers/proyect');

var router = express.Router();
// Movies endpoints
router.get('/movies', ProyectController.getMovies);
router.get('/movies/:id', ProyectController.getMovie);
router.post('/movies', ProyectController.createMovie);
router.put('/movies/:id', ProyectController.updateMovie);
router.delete('/movies/:id', ProyectController.deleteMovie);

module.exports = router;

