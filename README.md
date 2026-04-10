# Bot de Atención Automática para WhatsApp

Bot de respuesta automática integrado con WhatsApp, desarrollado en Node.js. Recibe mensajes de texto, detecta la intención del usuario mediante expresiones regulares y responde de forma automática, sin intervención humana.

---

## Tecnologías

| Herramienta | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express | Servidor HTTP (API REST) |
| whatsapp-web.js | Integración real con WhatsApp vía QR |
| qrcode-terminal | Muestra el código QR en consola |
| Expresiones regulares | Detección de intenciones |

No se utilizaron librerías de inteligencia artificial ni procesamiento de lenguaje natural.

---

## Estructura del proyecto

```
mini/
├── bot.js                              # Punto de entrada del bot de WhatsApp
├── .puppeteerrc.cjs                    # Configuración de Puppeteer (ruta de Chrome)
│
├── src/
│   ├── app.js                          # Servidor HTTP (API REST alternativa)
│   │
│   ├── whatsapp/
│   │   └── clienteWhatsapp.js          # Conexión y eventos de WhatsApp
│   │
│   ├── patrones/                       # Expresiones regulares por intención
│   │   ├── patronesUbicacion.js
│   │   ├── patronesHorario.js
│   │   └── patronesProducto.js
│   │
│   ├── respuestas/                     # Textos de respuesta por intención
│   │   ├── respuestasUbicacion.js
│   │   ├── respuestasHorario.js
│   │   └── respuestasProducto.js
│   │
│   ├── servicios/
│   │   ├── servicioDeteccion.js        # Detecta la intención con regex
│   │   └── servicioRespuesta.js        # Selecciona el texto de respuesta
│   │
│   ├── controladores/
│   │   └── controladorMensaje.js       # Procesa peticiones HTTP
│   │
│   ├── rutas/
│   │   └── rutasMensaje.js             # Define el endpoint POST /mensaje
│   │
│   └── utilidades/
│       └── helperRegex.js              # Funciones reutilizables para regex
│
└── package.json
```

---

## Flujo del sistema

```
Usuario envía mensaje por WhatsApp
             ↓
    clienteWhatsapp.js
    (evento 'message')
             ↓
    servicioDeteccion.js
    aplica regex → detecta intención
             ↓
    servicioRespuesta.js
    selecciona el texto de respuesta
             ↓
    mensaje.reply(respuesta)
    WhatsApp envía la respuesta al usuario
```

---

## Intenciones detectadas

| Intención | Ejemplos de mensajes |
|---|---|
| `saludo` | "hola", "buenas", "buenos días", "menú", "ayuda" |
| `ubicacion` | "¿Qué ubicaciones hay?", "dónde están", "dirección", "cómo llegar" |
| `horario` | "Horarios", "¿a qué hora abren?", "cuándo atienden", "cierran" |
| `producto` | "precio", "cuánto cuesta", "hay disponible", "stock", "costo" |
| `contacto` | "teléfono", "número", "correo", "cómo los contacto", "hablar con un asesor" |
| `redes` | "Instagram", "Facebook", "TikTok", "tienen redes", "página web" |
| `promocion` | "promoción", "oferta", "descuento", "2x1", "rebaja" |
| `queja` | "queja", "reclamo", "problema", "mal servicio", "sugerencia" |
| `desconocido` | Cualquier mensaje que no coincida con los anteriores |

---

## Cómo funciona la detección con regex

Cada intención tiene su propio archivo en `/patrones/` con un arreglo de expresiones regulares. El servicio de detección normaliza el texto (minúsculas, sin espacios extra) y lo prueba contra cada lista.

```js
// patronesHorario.js
const patronesHorario = [
  /horario/i,
  /a\s+qu[eé]\s+hora/i,
  /cu[aá]ndo\s+(abren|cierran|atienden)/i,
  /abren/i,
  /cierran/i,
];
```

Si el mensaje coincide con al menos uno, esa intención queda confirmada. Los patrones usan grupos como `[oó]` y `[aá]` para cubrir palabras con y sin tilde.

---

## Instalación

### Requisitos previos

- Node.js v18 o superior
- Una cuenta de WhatsApp activa en tu celular

### Pasos

**1. Instalar dependencias**
```bash
npm install
```

**2. Instalar Chrome para Puppeteer**

Ejecutar una sola vez. Descarga el navegador que usa el bot internamente.
```bash
PUPPETEER_CACHE_DIR=$(pwd)/.cache/puppeteer npx puppeteer browsers install chrome
```

**3. Iniciar el bot**
```bash
npm run bot
```

---

## Uso

Al ejecutar `npm run bot` aparece un código QR en la terminal:

```
📱 Escanea este código QR con WhatsApp:
```

En el celular: **WhatsApp → Menú (⋮) → Dispositivos vinculados → Vincular dispositivo** → escanear el QR.

Una vez vinculado:
```
Bot conectado a WhatsApp y listo para recibir mensajes.
```

Desde ese momento el bot responde automáticamente a cualquier mensaje que llegue al número vinculado.

### Registro en consola

Cada mensaje procesado se muestra en tiempo real:
```
📩 Mensaje: "¿a qué hora abren?" → Intención: horario
📩 Mensaje: "cuánto cuesta"      → Intención: producto
📩 Mensaje: "hola"               → Intención: desconocido
```

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run bot` | Inicia el bot de WhatsApp |
| `npm start` | Inicia el servidor HTTP (API REST) |

---

## Manejo de errores

El bot está preparado para los siguientes escenarios:

| Evento | Comportamiento |
|---|---|
| Desconexión inesperada | Se reconecta automáticamente |
| Error de autenticación | Muestra el error en consola sin caerse |
| Error al responder un mensaje | Registra el error y continúa escuchando |
| Mensaje no reconocido | Responde con un menú de opciones disponibles |

---

## Sesión persistente

La sesión de WhatsApp se guarda en la carpeta `.wwebjs_auth`. Esto significa que a partir de la segunda vez que se ejecute `npm run bot`, el bot se conecta directamente sin necesidad de escanear el QR de nuevo.

Para forzar una nueva vinculación, eliminar esa carpeta:
```bash
rm -rf .wwebjs_auth
```

---

## Cómo agregar una nueva intención

El sistema está diseñado para escalar sin modificar código existente.

**1.** Crear `src/patrones/patronesNuevo.js`:
```js
const patronesNuevo = [
  /palabra1/i,
  /palabra2/i,
];
module.exports = patronesNuevo;
```

**2.** Crear `src/respuestas/respuestasNuevo.js`:
```js
const respuestasNuevo = {
  principal: 'Aquí va el texto de respuesta.',
};
module.exports = respuestasNuevo;
```

**3.** Agregar en `servicioDeteccion.js`:
```js
if (coincideConAlgunPatron(texto, patronesNuevo)) return 'nuevo';
```

**4.** Agregar en `servicioRespuesta.js`:
```js
nuevo: respuestasNuevo.principal,
```

Solo esos 4 pasos. Ningún otro archivo se modifica.
