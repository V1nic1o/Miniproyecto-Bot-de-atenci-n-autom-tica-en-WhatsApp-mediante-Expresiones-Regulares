// Configura Puppeteer para guardar Chrome dentro del proyecto
// Esto evita problemas de permisos con la carpeta del sistema (~/.cache)

const path = require('path');

module.exports = {
  cacheDirectory: path.join(__dirname, '.cache', 'puppeteer'),
};
