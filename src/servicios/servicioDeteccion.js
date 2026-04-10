// Servicio encargado de detectar la intención del mensaje usando regex

const { coincideConAlgunPatron, normalizarTexto } = require('../utilidades/helperRegex');

const patronesSaludo    = require('../patrones/patronesSaludo');
const patronesUbicacion = require('../patrones/patronesUbicacion');
const patronesHorario   = require('../patrones/patronesHorario');
const patronesProducto  = require('../patrones/patronesProducto');
const patronesContacto  = require('../patrones/patronesContacto');
const patronesRedes     = require('../patrones/patronesRedes');
const patronesPromocion = require('../patrones/patronesPromocion');
const patronesQueja     = require('../patrones/patronesQueja');

/**
 * Analiza el mensaje y devuelve la intención detectada.
 * @param {string} mensaje - Texto recibido del usuario
 * @returns {string} - nombre de la intención o 'desconocido'
 */
function detectarIntencion(mensaje) {
  const texto = normalizarTexto(mensaje);

  if (coincideConAlgunPatron(texto, patronesSaludo))    return 'saludo';
  if (coincideConAlgunPatron(texto, patronesUbicacion)) return 'ubicacion';
  if (coincideConAlgunPatron(texto, patronesHorario))   return 'horario';
  if (coincideConAlgunPatron(texto, patronesProducto))  return 'producto';
  if (coincideConAlgunPatron(texto, patronesContacto))  return 'contacto';
  if (coincideConAlgunPatron(texto, patronesRedes))     return 'redes';
  if (coincideConAlgunPatron(texto, patronesPromocion)) return 'promocion';
  if (coincideConAlgunPatron(texto, patronesQueja))     return 'queja';

  return 'desconocido';
}

module.exports = { detectarIntencion };
