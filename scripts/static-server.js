#!/usr/bin/env node
/**
 * Zero-dependency static server for smoke tests.
 *
 * Why not `http-server` or `serve`? Those return their OWN generic 404 body,
 * so the local run and the GitHub Pages run behave differently on the one case
 * the suite specifically checks. This mirrors GitHub Pages:
 *
 *   - `/`            -> index.html
 *   - `/foo`         -> foo, then foo.html, then foo/index.html
 *   - anything else  -> 404.html WITH a real 404 status (not a soft 200)
 *
 * That last line is the point. A "soft 404" (error page served as HTTP 200) is
 * exactly the bug the suite's error-handling test exists to catch, so the local
 * server must not accidentally paper over it.
 *
 * BASE_PATH mounts the site under a prefix so local runs mirror a GitHub Pages
 * PROJECT site (served from /<repo>/, not /). Without this, 404.html's absolute
 * asset paths would resolve locally but not on Pages — or vice versa — and the
 * local suite would go green on a URL shape production never serves.
 *
 * Usage: node scripts/static-server.js [port]
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.argv[2] || process.env.PORT || 4173);
// Trailing slashes stripped so we can concatenate predictably.
const BASE_PATH = (process.env.BASE_PATH ?? '/velocity-car-rentals').replace(/\/$/, '');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
};

/**
 * Resolve a URL path to a file on disk, or null. Blocks path traversal.
 * Returns the string 'REDIRECT' when the caller should be sent to BASE_PATH.
 */
function resolve(urlPath) {
  let clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);

  if (BASE_PATH) {
    // Bare "/" is a convenience redirect to the mounted site root.
    if (clean === '/') return 'REDIRECT';
    if (clean === BASE_PATH) return 'REDIRECT';
    // Anything outside the mount point genuinely does not exist -> 404.
    if (!clean.startsWith(`${BASE_PATH}/`)) return null;
    clean = clean.slice(BASE_PATH.length);
  }

  const target = path.join(ROOT, clean);

  // Never serve outside the repo root, however the path is encoded.
  if (!target.startsWith(ROOT)) return null;

  const candidates = clean.endsWith('/')
    ? [path.join(target, 'index.html')]
    : [target, `${target}.html`, path.join(target, 'index.html')];

  for (const c of candidates) {
    try {
      if (fs.statSync(c).isFile()) return c;
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const file = resolve(req.url);

  if (file === 'REDIRECT') {
    res.writeHead(302, { Location: `${BASE_PATH}/` });
    return res.end();
  }

  if (!file) {
    const custom = path.join(ROOT, '404.html');
    const body = fs.existsSync(custom)
      ? fs.readFileSync(custom)
      : 'Not Found';
    // Status 404 with the branded body — same contract as GitHub Pages.
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(body);
  }

  res.writeHead(200, {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Static server: http://localhost:${PORT}${BASE_PATH}/`);
});
