// Expresiones regulares para detectar preguntas sobre redes sociales

const patronesRedes = [
  /redes\s+sociales/i,
  /instagram/i,
  /facebook/i,
  /tiktok/i,
  /twitter/i,
  /tienen\s+redes/i,
  /p[aá]gina\s+(web|de\s+facebook)/i,
  /s[ií]guenos/i,
];

module.exports = patronesRedes;
