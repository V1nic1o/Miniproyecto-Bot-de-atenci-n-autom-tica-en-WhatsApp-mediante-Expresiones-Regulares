// Punto de entrada del bot de WhatsApp
// Ejecutar con: npm run bot

const cliente = require('./src/whatsapp/clienteWhatsapp');

console.log('Iniciando bot de WhatsApp...');
console.log('Abriendo navegador (puede tardar unos segundos la primera vez)…');

// Arranca la conexión con WhatsApp
cliente.initialize().catch((err) => {
  console.error('No se pudo iniciar el bot:', err.message || err);
  process.exit(1);
});
