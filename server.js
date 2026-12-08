// Kucuk yerel sunucu: sadece Node.js ister, internet ve ek paket gerektirmez.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 8010, ROOT = __dirname;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm',
  '.task': 'application/octet-stream', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'
};
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/gesture-puzzle.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('Yasak'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Bulunamadi: ' + p); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log('');
  console.log('  Sunucu calisiyor: http://localhost:' + PORT + '/gesture-puzzle.html');
  console.log('  Oyun boyunca bu pencereyi ACIK birak. Kapatmak icin pencereyi kapat.');
  console.log('');
}).on('error', e => {
  console.log(e.code === 'EADDRINUSE' ? '  Port ' + PORT + ' zaten kullaniliyor. Eski siyah pencereleri kapat ve tekrar dene.' : e.message);
});
