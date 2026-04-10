// Expresiones regulares para detectar preguntas sobre contacto

const patronesContacto = [
  /contacto/i,
  /tel[eé]fono/i,
  /n[uú]mero/i,
  /llamar/i,
  /correo/i,
  /email/i,
  /c[oó]mo\s+(los|les|te)\s+contacto/i,
  /hablar\s+con\s+(alguien|un\s+asesor|una\s+persona)/i,
  /whatsapp/i,
];

module.exports = patronesContacto;
