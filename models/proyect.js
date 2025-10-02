'use strict'

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// Esquema de Pelicula
var PeliculaSchema = Schema({
    titulo: { type: String, required: true },
    director: String,
    año: Number,
    genero: String,
    calificacion: Number,
    descripcion: String,
    creado_en: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pelicula', PeliculaSchema);