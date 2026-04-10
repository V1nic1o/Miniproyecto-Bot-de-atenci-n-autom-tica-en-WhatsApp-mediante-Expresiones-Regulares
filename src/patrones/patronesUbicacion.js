// Expresiones regulares para detectar preguntas sobre ubicación o sucursales

const patronesUbicacion = [
  /ubicaci[oó]n/i,
  /d[oó]nde\s+(est[aá]n|queda|se\s+encuentra)/i,
  /sucursal/i,
  /direcci[oó]n/i,
  /c[oó]mo\s+llegar/i,
  /d[oó]nde\s+(los|les|te)\s+encuentro/i,
];

module.exports = patronesUbicacion;
