// Punto de entrada principal del bot de atención automática

const express = require('express');
const rutasMensaje = require('./rutas/rutasMensaje');

const app = express();
const PUERTO = 3000;

// Middleware para leer JSON en el cuerpo de las peticiones
app.use(express.json());

// Ruta base para mensajes
app.use('/mensaje', rutasMensaje);

app.listen(PUERTO, () => {
  console.log(`Bot activo en http://localhost:${PUERTO}`);
});
