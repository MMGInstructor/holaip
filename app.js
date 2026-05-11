const http = require('http');

// OpenShift nos pasará la IP mediante esta variable de entorno
const POD_IP = process.env.MY_POD_IP || "IP desconocida";
const PORT = 8080;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Hola, estoy en el Pod con IP: ${POD_IP}\n`);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});
