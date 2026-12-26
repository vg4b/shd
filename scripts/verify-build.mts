// Checks the built site the way a crawler without JavaScript sees it:
// every route has real content, its own title and a correct canonical URL,
// and the machine-readable files are present and consistent.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface RoutesConfig {
  languages: string[];
  routes: string[];
  legacyRoutes: Record<string, string>;
}

const SITE = 'https://slevy-hosting-domeny.cz';
const MIN_TEXT = 500;

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.join(scriptDir, '..', 'build');
const config: RoutesConfig = JSON.parse(fs.readFileSync(path.join(scriptDir, 'routes.json'), 'utf8'));

const failures: string[] = [];
const fail = (msg: string): void => {
  failures.push(msg);
};

const pageUrl = (lang: string, route: string): string => {
  const parts = [lang === 'cs' ? '' : lang, route].filter(Boolean);
  return `${SITE}/${parts.join('/')}${parts.length ? '/' : ''}`;
};

const visibleText = (html: string): string => {
  const start = html.indexOf('<div id="root">');
  const end = html.lastIndexOf('</body>');
  const root = start >= 0 && end > start ? html.slice(start, end) : '';
  return root
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;|&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const titlesByLang = new Map<string, Map<string, string>>();

for (const lang of config.languages) {
  for (const route of config.routes) {
    const url = pageUrl(lang, route);
    const file = path.join(buildDir, url.slice(SITE.length), 'index.html');
    if (!fs.existsSync(file)) {
      fail(`${url}: missing ${file}`);
      continue;
    }
    const html = fs.readFileSync(file, 'utf8');
    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? '';
    const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
    const text = visibleText(html);
    const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);

    if (!html.includes(`<html lang="${lang}"`)) fail(`${url}: <html lang> is not "${lang}"`);
    if (text.length < MIN_TEXT) fail(`${url}: only ${text.length} chars of text without JavaScript`);
    if (!/<h1[\s>]/.test(html)) fail(`${url}: no <h1>`);
    const descriptions = html.match(/<meta name="description"/g)?.length ?? 0;
    if (descriptions !== 1) fail(`${url}: expected 1 meta description, found ${descriptions}`);
    if (canonicals.length !== 1) fail(`${url}: expected 1 canonical, found ${canonicals.length}`);

    const canonical = canonicals[0] ?? '';
    const legacyTarget = config.legacyRoutes[route];
    if (route.startsWith('blog/')) {
      // Blog posts exist in one language and are canonical there
      if (!canonical.endsWith(`/${route}/`)) fail(`${url}: canonical ${canonical} does not point to the post`);
    } else if (route === 'privacy') {
      if (canonical !== pageUrl('cs', route)) fail(`${url}: canonical ${canonical} should be the Czech policy`);
    } else {
      const expected = pageUrl(lang, legacyTarget ?? route);
      if (canonical !== expected) fail(`${url}: canonical ${canonical}, expected ${expected}`);
    }

    for (const block of jsonLd) {
      try {
        JSON.parse(block.replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
      } catch {
        fail(`${url}: invalid JSON-LD`);
      }
    }
    // The site lists coupons and sells nothing, so Product markup would trigger Google's merchant listing checks
    if (jsonLd.some((block) => /"@type":\s*"Product"/.test(block.replace(/&quot;/g, '"')))) fail(`${url}: unexpected Product JSON-LD`);
    const needsJsonLd = route === '' || route.startsWith('blog/') || (!['blog', 'privacy', 'about', 'contact'].includes(route));
    if (needsJsonLd && jsonLd.length === 0) fail(`${url}: no JSON-LD`);

    // Titles must be unique among pages that are canonical in this language
    if (canonical === url) {
      const seen = titlesByLang.get(lang) ?? new Map<string, string>();
      const other = seen.get(title);
      if (other) fail(`${url}: same <title> as ${other}`);
      seen.set(title, url);
      titlesByLang.set(lang, seen);
    }
  }
}

// The SPA fallback must stay the untouched template
if (!fs.readFileSync(path.join(buildDir, '404.html'), 'utf8').includes('<div id="root"></div>')) {
  fail('404.html: expected the raw SPA template');
}

// Homepage structured data must identify the organization with contact and address
const home = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
if (!/"@type":"Organization"/.test(home) || !/"PostalAddress"/.test(home) || !/"email":"/.test(home)) {
  fail('/: Organization JSON-LD without email or PostalAddress');
}

// Every sitemap URL must be a prerendered page
const sitemap = fs.readFileSync(path.join(buildDir, 'sitemap.xml'), 'utf8');
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const file = path.join(buildDir, loc.slice(SITE.length), 'index.html');
  if (!fs.existsSync(file)) fail(`sitemap: ${loc} has no page`);
  else if (fs.readFileSync(file, 'utf8').includes('<div id="root"></div>')) fail(`sitemap: ${loc} is not prerendered`);
}

// Machine-readable files
const llms = fs.existsSync(path.join(buildDir, 'llms.txt')) ? fs.readFileSync(path.join(buildDir, 'llms.txt'), 'utf8') : '';
if (!/^# .+/.test(llms)) fail('llms.txt: missing or no H1 title');
if (!/^> .+/m.test(llms)) fail('llms.txt: missing blockquote summary');
if (!/^## When to use/m.test(llms)) fail('llms.txt: missing "When to use" section');
for (const [, link] of llms.matchAll(/\]\((https:\/\/slevy-hosting-domeny\.cz[^)]*)\)/g)) {
  const rel = link.slice(SITE.length);
  const target = rel.endsWith('.txt') || rel.endsWith('.xml') ? path.join(buildDir, rel) : path.join(buildDir, rel, 'index.html');
  if (!fs.existsSync(target)) fail(`llms.txt: broken link ${link}`);
}
const robots = fs.readFileSync(path.join(buildDir, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt: missing Sitemap line');
// Seznam Webmaster verification: seznam-wmt-<token>.txt must contain exactly <token>
const seznamFiles = fs.readdirSync(buildDir).filter((name) => /^seznam-wmt-\w+\.txt$/.test(name));
if (seznamFiles.length === 0) fail('Seznam Webmaster verification file missing');
for (const name of seznamFiles) {
  const token = name.slice('seznam-wmt-'.length, -'.txt'.length);
  if (fs.readFileSync(path.join(buildDir, name), 'utf8').trim() !== token) fail(`${name}: content does not match token`);
}

if (failures.length) {
  console.error(`Build verification failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`Build verification passed (${config.languages.length * config.routes.length} pages).`);
