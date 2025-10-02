'use strict';

const Pelicula = require('../models/proyect');

const controlador = {
    // Crear una nueva pelicula
    crearPelicula: async function (req, res) {
        try {
            const params = req.body;
            if (!params.titulo) return res.status(400).send({ mensaje: 'El campo titulo es requerido.' });

            const pelicula = new Pelicula({
                titulo: params.titulo,
                director: params.director,
                año: params.año,
                genero: params.genero,
                calificacion: params.calificacion,
                descripcion: params.descripcion
            });

            const guardada = await pelicula.save();
            return res.status(201).send({ pelicula: guardada });
        } catch (err) {
            return res.status(500).send({ mensaje: 'Error al guardar la película.', error: err.message });
        }
    },

    // Obtener todas las películas
    obtenerPeliculas: async function (req, res) {
        try {
            const peliculas = await Pelicula.find({});
            return res.status(200).send({ peliculas });
        } catch (err) {
            return res.status(500).send({ mensaje: 'Error al obtener películas.', error: err.message });
        }
    },

    // Obtener película por id
    obtenerPelicula: async function (req, res) {
        try {
            const id = req.params.id;
            if (!id) return res.status(400).send({ mensaje: 'Se requiere ID de película.' });

            const pelicula = await Pelicula.findById(id);
            if (!pelicula) return res.status(404).send({ mensaje: 'Película no encontrada.' });
            return res.status(200).send({ pelicula });
        } catch (err) {
            return res.status(500).send({ mensaje: 'Error al buscar la película.', error: err.message });
        }
    },

    // Actualizar película
    actualizarPelicula: async function (req, res) {
        try {
            const id = req.params.id;
            const cambios = req.body;

            const peliculaActualizada = await Pelicula.findByIdAndUpdate(id, cambios, { new: true });
            if (!peliculaActualizada) return res.status(404).send({ mensaje: 'Película no encontrada para actualizar.' });
            return res.status(200).send({ pelicula: peliculaActualizada });
        } catch (err) {
            return res.status(500).send({ mensaje: 'Error al actualizar la película.', error: err.message });
        }
    },

    // Eliminar película
    eliminarPelicula: async function (req, res) {
        try {
            const id = req.params.id;
            const peliculaEliminada = await Pelicula.findByIdAndDelete(id);
            if (!peliculaEliminada) return res.status(404).send({ mensaje: 'Película no encontrada para eliminar.' });
            return res.status(200).send({ pelicula: peliculaEliminada });
        } catch (err) {
            return res.status(500).send({ mensaje: 'Error al eliminar la película.', error: err.message });
        }
    }
};

module.exports = controlador;
