 'use strict'

var express = require('express');
var app = express();
var rutas = require('./routes/proyect');
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/api', rutas);

module.exports = app;

