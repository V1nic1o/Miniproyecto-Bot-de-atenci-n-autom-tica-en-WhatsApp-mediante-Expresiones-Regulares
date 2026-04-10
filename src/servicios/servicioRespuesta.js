// Servicio encargado de devolver el texto de respuesta según la intención

const respuestasSaludo    = require('../respuestas/respuestasSaludo');
const respuestasUbicacion = require('../respuestas/respuestasUbicacion');
const respuestasHorario   = require('../respuestas/respuestasHorario');
const respuestasProducto  = require('../respuestas/respuestasProducto');
const respuestasContacto  = require('../respuestas/respuestasContacto');
const respuestasRedes     = require('../respuestas/respuestasRedes');
const respuestasPromocion = require('../respuestas/respuestasPromocion');
const respuestasQueja     = require('../respuestas/respuestasQueja');

// Respuesta cuando no se reconoce ninguna intención
const RESPUESTA_DESCONOCIDA =
  '🤖 No entendí tu mensaje. Escribe *hola* para ver todas las opciones disponibles.';

/**
 * Devuelve el texto de respuesta correspondiente a la intención dada.
 * @param {string} intencion
 * @returns {string}
 */
function obtenerRespuesta(intencion) {
  const mapa = {
    saludo:    respuestasSaludo.principal,
    ubicacion: respuestasUbicacion.principal,
    horario:   respuestasHorario.principal,
    producto:  respuestasProducto.principal,
    contacto:  respuestasContacto.principal,
    redes:     respuestasRedes.principal,
    promocion: respuestasPromocion.principal,
    queja:     respuestasQueja.principal,
  };

  return mapa[intencion] ?? RESPUESTA_DESCONOCIDA;
}

module.exports = { obtenerRespuesta };
