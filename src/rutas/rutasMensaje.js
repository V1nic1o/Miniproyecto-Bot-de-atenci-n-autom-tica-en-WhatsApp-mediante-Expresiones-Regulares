// Define las rutas HTTP relacionadas con mensajes

const express = require('express');
const { procesarMensaje } = require('../controladores/controladorMensaje');

const enrutador = express.Router();

// POST /mensaje — recibe el mensaje y devuelve la respuesta automática
enrutador.post('/', procesarMensaje);

module.exports = enrutador;
