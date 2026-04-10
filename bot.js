// Punto de entrada del bot de WhatsApp
// Ejecutar con: npm run bot

const cliente = require('./src/whatsapp/clienteWhatsapp');

console.log('Iniciando bot de WhatsApp...');

// Arranca la conexión con WhatsApp
cliente.initialize();
