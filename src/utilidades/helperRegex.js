// Funciones reutilizables para trabajar con expresiones regulares

/**
 * Verifica si un texto coincide con al menos uno de los patrones dados.
 * @param {string} texto - El mensaje del usuario
 * @param {RegExp[]} patrones - Lista de expresiones regulares
 * @returns {boolean}
 */
function coincideConAlgunPatron(texto, patrones) {
  return patrones.some((patron) => patron.test(texto));
}

/**
 * Normaliza el texto: quita espacios extra y convierte a minúsculas.
 * @param {string} texto
 * @returns {string}
 */
function normalizarTexto(texto) {
  return texto.trim().toLowerCase();
}

module.exports = {
  coincideConAlgunPatron,
  normalizarTexto,
};
