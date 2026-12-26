const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');
const PORT = Number(process.env.PORT || 8765);
const ROOT = __dirname;
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;
  const file = pathname === '/' ? 'index.html' : path.basename(pathname);
  const allowed = new Set(['index.html', 'samurai_duel_enhanced.html']);
  if (!allowed.has(file)) { res.writeHead(404); return res.end('Not found'); }
  const full = path.join(ROOT, file);
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Game file missing. Put index.html beside server.js'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(data);
  });
});
const wss = new WebSocket.Server({ server });
const rooms = new Map();
function send(ws, data) { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(data)); }
wss.on('connection', ws => {
  ws.room = 'SAMURAI'; ws.clientId = Math.random().toString(36).slice(2, 9);
  ws.on('message', raw => {
    let msg; try { msg = JSON.parse(raw.toString()); } catch { return; }
    const room = String(msg.room || 'SAMURAI').slice(0, 20);
    if (msg.type === 'join') {
      ws.room = room;
      if (!rooms.has(room)) rooms.set(room, new Set());
      rooms.get(room).add(ws);
      send(ws, { type: 'joined', room, peers: rooms.get(room).size - 1 });
      return;
    }
    const peers = rooms.get(ws.room);
    if (!peers) return;
    for (const peer of peers) if (peer !== ws) send(peer, { ...msg, from: ws.clientId });
  });
  ws.on('close', () => {
    const peers = rooms.get(ws.room);
    if (peers) { peers.delete(ws); for (const peer of peers) send(peer, { type: 'bye', from: ws.clientId }); if (!peers.size) rooms.delete(ws.room); }
  });
});
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Samurai Duel LAN server listening on port ${PORT}`);
  console.log(`Open http://<THIS-DEVICE-LAN-IP>:${PORT}/ on both devices`);
});
