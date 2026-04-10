// Expresiones regulares para detectar preguntas sobre precios o disponibilidad

const patronesProducto = [
  /precio/i,
  /cu[aá]nto\s+cuesta/i,
  /disponible/i,
  /hay\s+stock/i,
  /tienen\s+.+\?/i,
  /valor/i,
  /costo/i,
];

module.exports = patronesProducto;
