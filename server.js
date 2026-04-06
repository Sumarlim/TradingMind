const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 8080;

const MIME = {
  '.html': 'text/html',
  '.js'  : 'text/javascript',
  '.css' : 'text/css',
};

http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  const ext     = path.extname(filePath);
  const mime    = MIME[ext] || 'text/plain';
  const content = fs.existsSync(filePath) ? fs.readFileSync(filePath) : null;

  if (!content) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': mime });
  res.end(content);
}).listen(PORT, () => {
  console.log(`\n✅ TradeMind berjalan di: http://localhost:${PORT}\n`);
  console.log('Tekan Ctrl+C untuk stop.\n');
});
