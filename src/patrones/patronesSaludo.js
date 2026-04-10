// Expresiones regulares para detectar saludos iniciales

const patronesSaludo = [
  /^hola/i,
  /^buenas/i,
  /^buen[oa]s\s+(d[ií]as|tardes|noches)/i,
  /^saludos/i,
  /^qu[eé]\s+tal/i,
  /^hey/i,
  /^inicio/i,
  /^men[uú]/i,
  /^ayuda/i,
  /^start/i,
];

module.exports = patronesSaludo;
