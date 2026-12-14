// Renders every route of the built SPA in headless Chrome and writes the
// resulting HTML to build/<route>/index.html, so crawlers that do not run
// JavaScript (AI crawlers, link previews) get the full content, title,
// canonical URL and JSON-LD. React then re-renders over it in the browser.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

interface RoutesConfig {
  languages: string[];
  routes: string[];
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.join(scriptDir, '..', 'build');
const config: RoutesConfig = JSON.parse(fs.readFileSync(path.join(scriptDir, 'routes.json'), 'utf8'));

// 404.html is written by create-language-dirs.js and is still the untouched template
const template = fs.readFileSync(path.join(buildDir, '404.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('build/404.html is already prerendered; run the full `npm run build` instead.');
}

const MIME: Record<string, string> = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};

// Static server: real files for assets, the raw template for every page
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  const filePath = path.join(buildDir, urlPath);
  const ext = path.extname(filePath);
  if (ext && filePath.startsWith(buildDir) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(template);
});

const pagePath = (lang: string, route: string): string => {
  const parts = [lang === 'cs' ? '' : lang, route].filter(Boolean);
  return `/${parts.join('/')}${parts.length ? '/' : ''}`;
};

const main = async (): Promise<void> => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Server did not start');
  const origin = `http://127.0.0.1:${address.port}`;

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const errors: string[] = [];

  const render = async (urlPath: string): Promise<string> => {
    // A fresh tab per route keeps one page's state from leaking into the next
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    // Block third-party scripts (analytics, consent) so they do not leak into the snapshot
    page.on('request', (request) => {
            if (request.url().startsWith(origin) || request.url().startsWith('data:')) request.continue();
      else request.abort();
    });
    page.on('pageerror', (err) => errors.push(`${urlPath}: ${String(err)}`));
    const t0 = Date.now();
    const lap = (label: string): void => {
      if (process.env.PRERENDER_DEBUG) console.log(urlPath, label, Date.now() - t0, 'ms');
    };
    try {
      await page.goto(`${origin}${urlPath}`, { waitUntil: 'load' });
      lap('load');
      await page.waitForFunction(() => (document.getElementById('root')?.children.length ?? 0) > 0);
      lap('rendered');
      // Let effects (title, canonical, JSON-LD) settle after the first render
      await new Promise((resolve) => setTimeout(resolve, 300));
      return await page.evaluate(() => {
        // Elements injected into <head> by inline third-party snippets
        document.head.querySelectorAll('img').forEach((el) => el.remove());
        return `<!DOCTYPE html>\n${document.documentElement.outerHTML}`;
      });
    } catch (err) {
      throw new Error(`Prerender of ${urlPath} failed: ${String(err)}`);
    } finally {
      await page.close();
    }
  };

  let count = 0;
  for (const lang of config.languages) {
    for (const route of config.routes) {
      const urlPath = pagePath(lang, route);
      // One retry absorbs an occasional slow headless Chrome start
      const html = await render(urlPath).catch(() => render(urlPath));
      const outDir = path.join(buildDir, urlPath);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html);
      count += 1;
    }
  }

  await browser.close();
  server.close();
  if (errors.length) {
    throw new Error(`Page errors during prerender:\n${errors.join('\n')}`);
  }
  console.log(`Prerendered ${count} pages.`);
};

main().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
