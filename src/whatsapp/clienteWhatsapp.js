// Módulo que configura y gestiona la conexión con WhatsApp

const path = require('path');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const { detectarIntencion } = require('../servicios/servicioDeteccion');
const { obtenerRespuesta }  = require('../servicios/servicioRespuesta');

// Ruta al Chrome descargado dentro del proyecto
const rutaChrome = path.join(
  __dirname, '..', '..', '.cache', 'puppeteer', 'chrome',
  'mac_arm-146.0.7680.153', 'chrome-mac-arm64',
  'Google Chrome for Testing.app', 'Contents', 'MacOS',
  'Google Chrome for Testing'
);

// LocalAuth guarda la sesión para no escanear el QR cada vez
const cliente = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    executablePath: rutaChrome,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
  authTimeoutMs: 60000, // 60 segundos para autenticarse
});

// Muestra el código QR en la terminal para vincular el celular
cliente.on('qr', (qr) => {
  console.log('\n📱 Escanea este código QR con WhatsApp:\n');
  qrcode.generate(qr, { small: true });
});

// Confirma cuando la sesión está activa
cliente.on('ready', () => {
  console.log('Bot conectado a WhatsApp y listo para recibir mensajes.');
});

// Maneja desconexiones inesperadas
cliente.on('disconnected', (razon) => {
  console.log('Bot desconectado:', razon);
  console.log('Reiniciando conexión...');
  cliente.initialize();
});

// Maneja fallo de autenticación
cliente.on('auth_failure', (mensaje) => {
  console.error('Error de autenticación:', mensaje);
});

// Escucha cada mensaje entrante
cliente.on('message', async (mensaje) => {
  const textoRecibido = mensaje.body;

  // Solo responde a mensajes de texto (ignora imágenes, audios, etc.)
  if (!textoRecibido) return;

  try {
    const intencion = detectarIntencion(textoRecibido);
    const respuesta = obtenerRespuesta(intencion);

    console.log(`Mensaje: "${textoRecibido}" → Intención: ${intencion}`);

    // Responde directamente al chat donde llegó el mensaje
    await mensaje.reply(respuesta);
  } catch (error) {
    console.error('Error al responder mensaje:', error.message);
  }
});

module.exports = cliente;
