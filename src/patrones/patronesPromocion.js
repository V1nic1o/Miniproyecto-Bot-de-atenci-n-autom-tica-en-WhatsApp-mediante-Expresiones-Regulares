// Expresiones regulares para detectar preguntas sobre promociones u ofertas

const patronesPromocion = [
  /promoci[oó]n/i,
  /oferta/i,
  /descuento/i,
  /hay\s+algo\s+(en\s+oferta|barato)/i,
  /promo/i,
  /especial/i,
  /rebaja/i,
  /liquidaci[oó]n/i,
  /2x1/i,
];

module.exports = patronesPromocion;
