const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const source = path.join(projectRoot, 'dist');
const destination = path.join(projectRoot, 'cordova', 'www');

if (!fs.existsSync(path.join(source, 'index.html'))) {
  throw new Error('No existe dist/index.html. Ejecuta primero el proceso de compilación.');
}

fs.rmSync(destination, { recursive: true, force: true });
fs.mkdirSync(destination, { recursive: true });
fs.cpSync(source, destination, { recursive: true });
process.stdout.write(`Archivos web copiados a ${destination}\n`);