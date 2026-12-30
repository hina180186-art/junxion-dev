import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const GUIDES_TS = path.join(ROOT, 'src', 'data', 'guides.ts');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function findBrowserExecutable() {
  const candidates = [
    process.env.PRERENDER_BROWSER,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function getRoutes() {
  const guidesSource = fs.readFileSync(GUIDES_TS, 'utf8');
  const guideSlugs = [...guidesSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  return [
    '/',
    '/portfolio',
    '/services',
    '/services/custom-websites',
    '/services/wordpress-websites',
    '/services/shopify-stores',
    '/services/seo-google-growth',
    '/services/ai-ugc-ads',
    '/services/branding-logo',
    '/studio',
    '/contact',
    '/guides',
    ...guideSlugs.map((slug) => `/guides/${slug}`),
    '/privacy',
    '/terms',
  ];
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

function startStaticServer(baseHtml) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || '/').split('?')[0].split('#')[0];
      const safePath = path.normalize(decodeURIComponent(rawUrl)).replace(/^(\.\.(\/|\\|$))+/, '');
      let filePath = path.join(DIST, safePath === path.sep ? 'index.html' : safePath);

      // Serve baseHtml for HTML navigation routes so every route mounts cleanly from the original SPA shell
      const ext = path.extname(filePath).toLowerCase();
      if (!ext || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(baseHtml);
        return;
      }

      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForCdpEndpoint(port, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch {
      // retry
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for headless browser CDP on port ${port}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    const payload = JSON.stringify({ id, method, params });
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 20000);
      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      this.ws.send(payload);
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(val) {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildPrerenderedHtml(baseHtml, snapshot) {
  // Strip tags that we will replace with route-specific rendered values
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  const headInject = [];
  if (snapshot.title) {
    headInject.push(`    <title>${escapeHtml(snapshot.title)}</title>`);
  }
  for (const m of snapshot.metas) {
    headInject.push(`    <meta ${m.attr}="${escapeAttr(m.key)}" content="${escapeAttr(m.content)}" />`);
  }
  if (snapshot.canonical) {
    headInject.push(`    <link rel="canonical" href="${escapeAttr(snapshot.canonical)}" />`);
  }
  for (const jsonStr of snapshot.jsonLds) {
    const safeJson = String(jsonStr).replace(/<\/script/gi, '<\\/script');
    headInject.push(`    <script type="application/ld+json">${safeJson}</script>`);
  }

  html = html.replace('</head>', () => `${headInject.join('\n')}\n  </head>`);
  html = html.replace(/<div\s+id="root">\s*<\/div>/i, () => `<div id="root">${snapshot.rootHtml}</div>`);
  return html;
}

async function run() {
  const baseHtmlPath = path.join(DIST, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const browserExe = findBrowserExecutable();
  if (!browserExe) {
    throw new Error(
      'No Chromium/Edge binary found for prerendering. Set PRERENDER_BROWSER env var.'
    );
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const routes = getRoutes();
  const cdpPort = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'junxion-prerender-'));
  const { server, port: serverPort } = await startStaticServer(baseHtml);

  const browserProc = spawn(
    browserExe,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--mute-audio',
      '--disable-extensions',
      '--disable-background-networking',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let client = null;
  try {
    await waitForCdpEndpoint(cdpPort);
    const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const targets = await listRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error('Could not find CDP page target');
    }

    client = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // Block external analytics/font hangs? Keep fonts quick, block only slow third-party tracking
    await client.send('Network.enable');
    await client.send('Network.setBlockedURLs', {
      urls: [
        'https://static.cloudflareinsights.com/*',
        'https://www.google.com/maps*',
        'https://api.web3forms.com/*',
      ],
    });

    const results = [];
    for (const route of routes) {
      const targetUrl = `http://127.0.0.1:${serverPort}${route}`;
      await client.send('Page.navigate', { url: targetUrl });

      // Wait for React mount, lazy chunk load, H1 render, and SeoHead effect
      let ready = false;
      for (let attempt = 0; attempt < 60; attempt++) {
        const evalRes = await client.send('Runtime.evaluate', {
          returnByValue: true,
          expression: `(() => {
            const busy = !!document.querySelector('[aria-busy="true"]');
            const h1 = document.querySelector('h1');
            const root = document.getElementById('root');
            return {
              complete: document.readyState === 'complete',
              busy,
              hasH1: !!(h1 && h1.innerText.trim().length > 0),
              textLen: root ? root.innerText.trim().length : 0,
            };
          })()`,
        });
        const v = evalRes?.result?.value;
        if (v && v.complete && !v.busy && v.hasH1 && v.textLen > 60) {
          ready = true;
          break;
        }
        await sleep(150);
      }

      if (!ready) {
        throw new Error(`Route failed to render H1/content in time: ${route}`);
      }

      // Let SeoHead useEffect & mount reveal settle cleanly
      await client.send('Runtime.evaluate', {
        awaitPromise: true,
        expression: `Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))])`,
      });
      await sleep(700);

      // Extract head metadata, JSON-LD blocks, and #root HTML
      const snapRes = await client.send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const title = document.title;
          const metas = [];
          const selectors = [
            ['name', 'description'],
            ['name', 'robots'],
            ['property', 'og:title'],
            ['property', 'og:description'],
            ['property', 'og:type'],
            ['property', 'og:url'],
            ['property', 'og:site_name'],
            ['property', 'og:locale'],
            ['property', 'og:image'],
            ['property', 'og:image:width'],
            ['property', 'og:image:height'],
            ['property', 'og:image:alt'],
            ['name', 'twitter:card'],
            ['name', 'twitter:title'],
            ['name', 'twitter:description'],
            ['name', 'twitter:image'],
          ];
          for (const [attr, key] of selectors) {
            const el = document.querySelector(\`meta[\${attr}="\${key}"]\`);
            if (el && el.getAttribute('content')) {
              metas.push({ attr, key, content: el.getAttribute('content') });
            }
          }
          const canonicalEl = document.querySelector('link[rel="canonical"]');
          const canonical = canonicalEl ? canonicalEl.getAttribute('href') : null;
          const jsonLds = [...document.querySelectorAll('script[type="application/ld+json"]')]
            .map(s => s.textContent?.trim())
            .filter(Boolean);
          const root = document.getElementById('root');
          const h1 = document.querySelector('h1');
          return {
            title,
            metas,
            canonical,
            jsonLds,
            h1Text: h1 ? h1.innerText.replace(/\\s+/g, ' ').trim() : '',
            textLen: root ? root.innerText.trim().length : 0,
            rootHtml: root ? root.innerHTML : '',
          };
        })()`,
      });

      const snapshot = snapRes?.result?.value;
      if (!snapshot || !snapshot.h1Text || snapshot.rootHtml.length < 500 || snapshot.jsonLds.length < 1) {
        throw new Error(
          `Incomplete prerender snapshot for ${route} (h1=${JSON.stringify(snapshot?.h1Text)}, htmlLen=${snapshot?.rootHtml?.length}, jsonLd=${snapshot?.jsonLds?.length})`
        );
      }

      const finalHtml = buildPrerenderedHtml(baseHtml, snapshot);
      const outPath =
        route === '/'
          ? path.join(DIST, 'index.html')
          : path.join(DIST, `${route.replace(/^\/+|\/+$/g, '')}.html`);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, finalHtml, 'utf8');

      results.push({
        route,
        bytes: Buffer.byteLength(finalHtml, 'utf8'),
        jsonLdCount: snapshot.jsonLds.length,
        h1: snapshot.h1Text.slice(0, 62),
      });
    }

    console.log(`[prerender] Successfully prerendered ${results.length}/${routes.length} routes:`);
    for (const r of results) {
      console.log(`  - ${r.route.padEnd(48)} ${String(r.bytes).padStart(7)} B | ld+json:${r.jsonLdCount} | H1: ${r.h1}`);
    }
  } finally {
    if (client) client.close();
    try {
      browserProc.kill('SIGKILL');
    } catch {
      // ignore
    }
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

run().catch((err) => {
  console.error('[prerender] FAILED:', err);
  process.exit(1);
});
