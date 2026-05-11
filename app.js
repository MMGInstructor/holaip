const http = require('http');

const POD_IP = process.env.MY_POD_IP || "IP desconocida";
const PORT = 8080;

const server = http.createServer((req, res) => {
    // Ruta de salud para OpenShift
    if (req.url === '/healthz') {
        res.writeHead(200);
        res.end('ok');
        return;
    }

    // Ruta principal
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Hola, estoy en el Pod con IP: ${POD_IP}\n`);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
    console.log(`IP configurada: ${POD_IP}`);
});
