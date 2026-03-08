// ═══════════════════════════════════════════════════════════════
//  C. Abdul Hakeem College — Student Analytics Dashboard Server
//  Run: node server.js
//  Open: http://localhost:3000
// ═══════════════════════════════════════════════════════════════

const http    = require('http');
const fs      = require('fs');
const path    = require('path');
const os      = require('os');

const PORT    = process.env.PORT || 3000;
const PUBLIC  = path.join(__dirname, 'public');

// ── MIME types ──────────────────────────────────────────────────
const MIME = {
  '.html' : 'text/html; charset=utf-8',
  '.css'  : 'text/css',
  '.js'   : 'application/javascript',
  '.json' : 'application/json',
  '.png'  : 'image/png',
  '.jpg'  : 'image/jpeg',
  '.jpeg' : 'image/jpeg',
  '.gif'  : 'image/gif',
  '.svg'  : 'image/svg+xml',
  '.ico'  : 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff' : 'font/woff',
  '.ttf'  : 'font/ttf',
};

// ── Request handler ─────────────────────────────────────────────
const server = http.createServer((req, res) => {
  // Normalise URL — strip query string, decode URI
  let urlPath = req.url.split('?')[0];
  try { urlPath = decodeURIComponent(urlPath); } catch(_) {}

  // Root → serve index.html
  if (urlPath === '/' || urlPath === '') urlPath = '/index.html';

  const filePath = path.join(PUBLIC, urlPath);

  // Security: block path traversal outside PUBLIC folder
  if (!filePath.startsWith(PUBLIC)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('403 Forbidden');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Fallback to index.html for any unknown route (SPA-friendly)
        fs.readFile(path.join(PUBLIC, 'index.html'), (e2, d2) => {
          if (e2) { res.writeHead(404); return res.end('404 Not Found'); }
          res.writeHead(200, { 'Content-Type': MIME['.html'] });
          res.end(d2);
        });
      } else {
        res.writeHead(500);
        res.end('500 Internal Server Error');
      }
      return;
    }

    const ext  = path.extname(filePath).toLowerCase();
    const mime = MIME[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type'  : mime,
      'Cache-Control' : 'no-cache',           // always fresh during dev
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(data);
  });

  // Simple access log
  const time = new Date().toLocaleTimeString();
  console.log(`  [${time}]  ${req.method}  ${req.url}`);
});

// ── Start ────────────────────────────────────────────────────────
server.listen(PORT, '0.0.0.0', () => {
  // Detect local IPs
  const nets   = os.networkInterfaces();
  const ips    = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }

  console.log('\n');
  console.log('  ╔══════════════════════════════════════════════════╗');
  console.log('  ║   C. Abdul Hakeem College Dashboard — Server     ║');
  console.log('  ╠══════════════════════════════════════════════════╣');
  console.log(`  ║   Local :  http://localhost:${PORT}                 ║`);
  ips.forEach(ip =>
    console.log(`  ║   Network: http://${ip.padEnd(15)}:${PORT}             ║`)
  );
  console.log('  ╠══════════════════════════════════════════════════╣');
  console.log('  ║   Press  Ctrl + C  to stop the server            ║');
  console.log('  ╚══════════════════════════════════════════════════╝');
  console.log('\n  Waiting for requests...\n');
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n  ✖  Port ${PORT} is already in use.`);
    console.error(`     Try:  PORT=3001 node server.js\n`);
  } else {
    console.error('\n  ✖  Server error:', err.message);
  }
  process.exit(1);
});
