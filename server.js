const http = require('http');
const fs = require('fs');
const path = require('path');

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon'
};

const REDIRECTS = {
    '/': '/Panel_Maestro/panel.html',
    '/Panel_Maestro': '/Panel_Maestro/panel.html',
    '/Panel_Maestro/': '/Panel_Maestro/panel.html',
    '/Panel_Maestro/mis_alumnos': '/Panel_Maestro/panel.html#alumnos',
    '/Panel_Maestro/mis_alumnos/': '/Panel_Maestro/panel.html#alumnos',
    '/Panel_Maestro/mis_alumnos/alumnos.html': '/Panel_Maestro/panel.html#alumnos',
    '/Panel_Maestro/mis_grupos': '/Panel_Maestro/panel.html#grupos',
    '/Panel_Maestro/mis_grupos/': '/Panel_Maestro/panel.html#grupos',
    '/Panel_Maestro/mis_grupos/grupos.html': '/Panel_Maestro/panel.html#grupos',
    '/Panel_Maestro/Asistenicias': '/Panel_Maestro/panel.html#asistencias',
    '/Panel_Maestro/Asistenicias/': '/Panel_Maestro/panel.html#asistencias',
    '/Panel_Maestro/Asistenicias/asistencias.html': '/Panel_Maestro/panel.html#asistencias',
    '/Panel_Maestro/asistencias': '/Panel_Maestro/panel.html#asistencias',
    '/Panel_Maestro/Seguimiento': '/Panel_Maestro/panel.html#seguimiento',
    '/Panel_Maestro/Seguimiento/': '/Panel_Maestro/panel.html#seguimiento',
    '/Panel_Maestro/Seguimiento/seguimiento.html': '/Panel_Maestro/panel.html#seguimiento',
    '/Panel_Maestro/seguimiento': '/Panel_Maestro/panel.html#seguimiento'
};

function sendError(res, statusCode, message) {
    res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(message);
}

const server = http.createServer((req, res) => {
    let pathname;
    try {
        const reqUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);
        pathname = decodeURIComponent(reqUrl.pathname);
    } catch {
        sendError(res, 400, '400 - Solicitud inválida');
        return;
    }

    if (REDIRECTS[pathname]) {
        res.writeHead(302, { Location: REDIRECTS[pathname] });
        res.end();
        return;
    }

    const relativePath = pathname.replace(/^\/+/, '');
    const filePath = path.resolve(ROOT_DIR, relativePath);
    const relCheck = path.relative(ROOT_DIR, filePath);

    if (relCheck.startsWith('..') || path.isAbsolute(relCheck)) {
        sendError(res, 403, '403 - Acceso denegado');
        return;
    }

    fs.stat(filePath, (err, stats) => {
        if (err) {
            sendError(res, 404, '404 - Archivo no encontrado');
            return;
        }

        const targetPath = stats.isDirectory() ? path.join(filePath, 'index.html') : filePath;
        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        fs.readFile(targetPath, (readErr, data) => {
            if (readErr) {
                sendError(res, 404, '404 - Archivo no encontrado');
                return;
            }
            res.writeHead(200, { 'Content-Type': contentType });
            if (req.method === 'HEAD') {
                res.end();
                return;
            }
            res.end(data);
        });
    });
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n  El puerto ${PORT} ya está en uso. Prueba con otro puerto, por ejemplo:`);
        console.error(`  $env:PORT=3001; npm start\n`);
        process.exit(1);
    }
    throw err;
});

server.listen(PORT, HOST, () => {
    console.log('');
    console.log('  Liga de MMA de Boyacá — Panel Maestro');
    console.log(`  Abre en tu navegador: http://${HOST}:${PORT}`);
    console.log('  Presiona Ctrl + C para detenerlo.');
    console.log('');
});
