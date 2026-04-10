// Controlador que recibe el mensaje, llama a los servicios y devuelve la respuesta

const { detectarIntencion } = require('../servicios/servicioDeteccion');
const { obtenerRespuesta }  = require('../servicios/servicioRespuesta');

/**
 * Procesa la petición HTTP con el mensaje del usuario.
 * Detecta la intención y responde automáticamente.
 */
function procesarMensaje(req, res) {
  const { mensaje } = req.body;

  // Validar que llegó un mensaje
  if (!mensaje || typeof mensaje !== 'string') {
    return res.status(400).json({ error: 'El campo "mensaje" es requerido.' });
  }

  const intencion = detectarIntencion(mensaje);
  const respuesta = obtenerRespuesta(intencion);

  return res.json({ intencion, respuesta });
}

module.exports = { procesarMensaje };
