// Expresiones regulares para detectar preguntas sobre horarios de atención

const patronesHorario = [
  /horario/i,
  /a\s+qu[eé]\s+hora/i,
  /cu[aá]ndo\s+(abren|cierran|atienden)/i,
  /abren/i,
  /cierran/i,
  /d[ií]as\s+de\s+atenci[oó]n/i,
];

module.exports = patronesHorario;
