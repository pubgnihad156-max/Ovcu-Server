const http = require('http');
const { WebSocketServer } = require('ws');

const server = http.createServer((req, res) => res.end('Ovcu serveri isleyir'));
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });

wss.on('connection', socket => {
  socket.on('error', () => {});
  socket.on('message', data => {
    for (const other of wss.clients)
      if (other !== socket && other.readyState === 1) other.send(data.toString());
  });
});

server.listen(process.env.PORT || 8080, () => console.log('Server hazirdir'));
