 'use strict'

var app = require('./app');
var mongoose = require('mongoose');

var port = process.env.PORT || 3900;

mongoose.Promise = global.Promise;
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/moviesdb';

mongoose.connect(mongoUrl)
    .then(() => {
        console.log('Conexión a la base de datos establecida con éxito:', mongoUrl);
        app.listen(port, function () {
            console.log('Servidor corriendo en http://localhost:' + port);
        });
    })
    .catch((error) => {
        console.error('Error al conectar a la base de datos:', error);
        process.exit(1);
    });

