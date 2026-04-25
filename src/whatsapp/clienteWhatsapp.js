// Módulo que configura y gestiona la conexión con WhatsApp

const fs = require('fs');
const puppeteer = require('puppeteer');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const { detectarIntencion } = require('../servicios/servicioDeteccion');
const { obtenerRespuesta }  = require('../servicios/servicioRespuesta');

// Misma ruta que usa `puppeteer browsers install` (respeta .puppeteerrc.cjs)
function resolverExecutablePathChrome() {
  let ruta;
  try {
    ruta = puppeteer.executablePath();
  } catch (err) {
    console.error('No se pudo resolver la ruta de Chrome para Puppeteer:', err.message);
    process.exit(1);
  }
  if (!fs.existsSync(ruta)) {
    console.error(
      'Chrome para Puppeteer no está instalado (o la caché no coincide).\n' +
        'Desde la raíz del proyecto ejecuta:\n' +
        '  PUPPETEER_CACHE_DIR=$(pwd)/.cache/puppeteer npx puppeteer browsers install chrome\n' +
        '\nRuta esperada por Puppeteer:\n' +
        ruta
    );
    process.exit(1);
  }
  return ruta;
}

// LocalAuth guarda la sesión para no escanear el QR cada vez
const cliente = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    executablePath: resolverExecutablePathChrome(),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
  authTimeoutMs: 60000, // 60 segundos para autenticarse
});

// Muestra el código QR en la terminal para vincular el celular
cliente.on('qr', (qr) => {
  console.log('\n📱 Escanea este código QR con WhatsApp:\n');
  qrcode.generate(qr, { small: true });
});

// Progreso al cargar WhatsApp Web (evita la sensación de “congelado”)
cliente.on('loading_screen', (porcentaje) => {
  console.log(`Cargando WhatsApp Web… ${porcentaje}%`);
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
