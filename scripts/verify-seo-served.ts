import { landingPages } from '../src/content/landing-pages';
import { isContentDate, sitemapEntries } from './sitemap-dates';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { guides, guideBySlug, guidePath, guideReviewed, SITE } from '../src/content/guides';
import { brandTitle } from '../src/content/organization';
import { siteMetadata } from '../src/content/site-seo';
import { existingRoutes, newRoutes, staticFile } from './seo-routes';

const base = process.env.SEO_PREVIEW_URL || 'http://127.0.0.1:4180';
const output = 'verification/aeo-seo';
await mkdir(output, { recursive: true });
const allRoutes = [...existingRoutes.map(r => r.path), ...newRoutes];
const known = new Set([...allRoutes, '/dashboard']);
const titles = new Set<string>();
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.deepEqual(new Set(sitemapRoutes), new Set(allRoutes), 'Sitemap must list every canonical route exactly once');
assert.equal(sitemapRoutes.length, allRoutes.length);
const expectedDates = new Map(sitemapEntries().map(entry => [entry.path, entry.modified]));
for (const [, location, content] of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)) {
  const date = content.match(/^<lastmod>([^<]+)<\/lastmod>$/)?.[1];
  assert.ok(content === '' || (date && isContentDate(date)), 'Valid optional sitemap date');
  assert.equal(date, expectedDates.get(new URL(location).pathname), 'Served date matches per-page source');
}
const robots = await (await fetch(`${base}/robots.txt`)).text();
for (const bot of ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'Perplexity-User', 'Applebot-Extended']) assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /`));
assert.ok(robots.includes(`${SITE}/sitemap.xml`));
const llms = await (await fetch(`${base}/llms.txt`)).text();
for (const path of ['/guides', '/about']) assert.ok(llms.includes(SITE + path));
const notFound = await readFile('dist/404.html', 'utf8');
const unknownPaths = ['/zzz-not-a-page', '/guides/not-a-guide', '/services/not-a-service'];
for (const path of unknownPaths) {
  const response = await fetch(base + path);
  assert.equal(response.status, 404, path);
  assert.equal(await response.text(), notFound, path);
}
for (const [path, destination] of [['/privacy-policy', '/privacy'], ['/terms-of-service', '/terms']]) {
  const response = await fetch(base + path, { redirect: 'manual' });
  await response.arrayBuffer();
  assert.equal(response.status, 308, path);
  assert.equal(response.headers.get('location'), destination);
}
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ javaScriptEnabled: false });
await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
const tab = await context.newPage();
const checks: object[] = [];
const links = new Set<string>();
try {
  for (const path of [...allRoutes, '/dashboard']) {
    const response = await fetch(base + path, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    assert.ok(response.headers.get('content-type')?.includes('text/html'));
    const html = await response.text();
    const local = await readFile(`dist${staticFile(path)}`, 'utf8');
    assert.equal(html, local, `${path} must serve its static file, not the SPA fallback`);
    const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    assert.equal(ld.length, 1, path);
    const expected = siteMetadata(path);
    assert.deepEqual(ld[0], expected.jsonLd, path);
    await tab.goto(base + path, { waitUntil: 'domcontentloaded' });
    assert.equal(await tab.locator('h1').count(), 1, path);
    assert.equal(await tab.title(), expected.title);
    assert.ok(!titles.has(expected.title), `Duplicate title: ${expected.title}`);
    titles.add(expected.title);
    assert.equal(await tab.locator('meta[name="robots"][content="noindex"]').count(), path === '/dashboard' ? 1 : 0);
    assert.ok(await tab.locator('header a[href="/guides"]').count(), `${path}: header must link to guides`);
    if (path === '/') {
      for (const selector of ['main', 'footer']) assert.ok(await tab.locator(`${selector} a[href="/guides"]`).count(), `${selector} must link to guides`);
    }
    assert.equal(await tab.locator('meta[name="description"]').getAttribute('content'), expected.description);
    assert.equal(await tab.locator('link[rel="canonical"]').getAttribute('href'), expected.canonical);
    assert.equal(await tab.locator('meta[property="og:url"]').getAttribute('content'), expected.canonical);
    assert.equal(await tab.locator('meta[property="og:title"]').getAttribute('content'), expected.title);
    assert.equal(await tab.locator('meta[property="og:description"]').getAttribute('content'), expected.description);
    assert.equal(await tab.locator('meta[name="twitter:title"]').getAttribute('content'), expected.title);
    assert.equal(await tab.locator('meta[name="twitter:description"]').getAttribute('content'), expected.description);
    if (path.startsWith('/guides')) {
      assert.equal(await tab.locator('#guide-contact form').count(), 1);
      assert.ok(await tab.locator('#guide-contact input').first().isDisabled(), 'Static form must not submit a native GET without JavaScript');
      assert.ok((await tab.locator('.guide-meta').textContent())?.includes(`Last reviewed ${guideReviewed(guideBySlug(path.replace(/^\/guides\//, '')))}`));
    }
    const page = guides.find(g => guidePath(g.slug) === path);
    if (page) {
      if (page.kind === 'state') assert.ok(page.verdict || page.answer.startsWith('Short answer: '));
      if (page.kind === 'comparison') assert.ok(page.faq.some(f => f.answer.includes('the provider they apply with')));
      assert.equal(await tab.locator('[data-answer-first="true"]').textContent(), page.answer);
      const faq = await tab.locator('.guide-faq').evaluateAll(nodes => nodes.map(node => ({ question: node.querySelector('summary')?.textContent, answer: node.querySelector('p')?.textContent })));
      assert.deepEqual(faq, page.faq);
      assert.equal(await tab.locator('.guide-inline-cta').count(), 1);
      for (const section of page.sections) assert.ok((await tab.locator('.guide-article').textContent())?.includes(section.body));
    }
    const hrefs = await tab.locator('a[href]').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')!));
    for (const href of hrefs) {
      const url = new URL(href, base + path);
      if (![base, SITE].includes(url.origin)) continue;
      links.add(url.pathname + url.hash);
      assert.ok(known.has(url.pathname), `Unknown internal route ${href} from ${path}`);
      if (url.pathname === path && url.hash) assert.equal(await tab.locator(`[id=${JSON.stringify(decodeURIComponent(url.hash.slice(1)))}]`).count(), 1, `Missing fragment ${href}`);
    }
    checks.push({ path, status: response.status, staticMatch: true, jsonLd: true, metadata: true, noJavaScriptContent: true, formPresent: path.startsWith('/guides') });
  }
  // Check client mounting, mobile reflow, and navigation metadata for every static route.
  const live = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
  await live.route('**/*', route => new URL(route.request().url()).origin === base && route.request().method() === 'GET' && !route.request().url().includes('/api/') ? route.continue() : route.abort());
  const liveTab = await live.newPage();
  const errors: string[] = [];
  liveTab.on('pageerror', error => errors.push(error.message));
  for (const path of [...allRoutes, '/dashboard']) {
    await liveTab.goto(base + path, { waitUntil: 'networkidle' });
    assert.equal(await liveTab.locator('h1').count(), 1, `Mounted ${path}`);
    assert.equal(await liveTab.title(), siteMetadata(path).title, `Mounted title ${path}`);
    assert.ok(await liveTab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${path} horizontal overflow at 375px`);
  }
  await mkdir('verification/screens', { recursive: true });
  for (const [path, file] of [['/about', 'about-375'], [unknownPaths[0], '404-375']]) {
    await liveTab.goto(base + path, { waitUntil: 'networkidle' });
    assert.ok(await liveTab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${path} horizontal overflow at 375px`);
    await liveTab.screenshot({ path: `verification/screens/${file}.png`, fullPage: true });
  }
  for (const path of unknownPaths) {
    await liveTab.goto(base + path);
    assert.equal(await liveTab.locator('h1').textContent(), 'Page not found');
    assert.equal(await liveTab.title(), brandTitle('Page not found'));
    assert.equal(await liveTab.locator('meta[name="robots"][content="noindex"]').count(), 1);
  }
  await liveTab.goto(base + '/');
  await liveTab.getByRole('button', { name: 'Open menu' }).click();
  assert.ok(await liveTab.locator('header a[href="/guides"]:visible').count(), 'Home mobile menu links to Guides');

  // Client-side navigation check uses a desktop viewport: the /work nav link is hidden behind the mobile menu at 375px.
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await desktop.route('**/*', route => new URL(route.request().url()).origin === base && route.request().method() === 'GET' && !route.request().url().includes('/api/') ? route.continue() : route.abort());
  const navTab = await desktop.newPage();
  navTab.on('pageerror', error => errors.push(error.message));
  await navTab.goto(base + '/services', { waitUntil: 'networkidle' });
  await navTab.locator('a[href="/work"]:visible').first().click();
  await navTab.waitForURL(base + '/work');
  assert.equal(await navTab.title(), siteMetadata('/work').title);
  assert.equal(await navTab.locator('link[rel="canonical"]').getAttribute('href'), SITE + '/work');
  await navTab.goto(base + '/', { waitUntil: 'networkidle' });
  assert.ok(await navTab.locator('header a[href="/guides"]:visible').count(), 'Desktop home header links to Guides');
  await navTab.evaluate(() => {
    history.pushState({}, '', '/services/not-a-service');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await navTab.getByRole('heading', { name: 'Page not found' }).waitFor();
  assert.equal(await navTab.title(), brandTitle('Page not found'));
  assert.equal(await navTab.locator('meta[name="robots"][content="noindex"]').count(), 1);
  await navTab.getByRole('link', { name: 'Home', exact: true }).click();
  await navTab.waitForURL(base + '/');
  assert.equal(await navTab.title(), siteMetadata('/').title);
  assert.equal(await navTab.locator('meta[name="robots"]').count(), 0);
  await desktop.close();
  assert.deepEqual(errors, [], 'Client runtime errors');
  const fragments = [...links].filter(link => link.includes('#') && !link.startsWith('/guides'));
  for (const path of new Set(fragments.map(link => link.split('#')[0]))) {
    await liveTab.goto(base + path, { waitUntil: 'networkidle' });
    for (const link of fragments.filter(link => link.split('#')[0] === path)) {
      const id = decodeURIComponent(link.split('#')[1]);
      assert.equal(await liveTab.locator(`[id=${JSON.stringify(id)}]`).count(), 1, `Missing existing fragment ${link}`);
    }
  }
  for (const path of existingRoutes.map(r => r.path)) {
    const response = await fetch(base + path, { redirect: 'manual' });
    // Consume the response so Node can release the connection after the status check.
    await response.arrayBuffer();
    assert.equal(response.status, 200, path);
  }
  await live.close();
} finally { await browser.close(); }
// Explicit curl evidence, separate from browser/Fetch checks.
const curlRoutes = ['/', '/about', '/services', '/services/web-design', '/restaurants', '/work', '/guides', '/guides/payment-processing', '/guides/switch-from-stripe', '/guides/california-dual-pricing', '/guides/stop-paying-credit-card-processing-fees', ...landingPages.map(page => page.path)];
const curlEvidence = curlRoutes.map(path => {
  const result = execFileSync('curl', ['--fail', '--silent', '--show-error', '-w', '\nHTTP_STATUS=%{http_code}', base + path], { encoding: 'utf8', maxBuffer: 5_000_000 });
  assert.ok(result.endsWith('HTTP_STATUS=200'), `curl must return 200 for ${path}`);
  return `${path}\n${result.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0]}\n${result.match(/<title>[^<]*<\/title>/)?.[0]}\n${result.match(/<meta name="description"[^>]*>/)?.[0]}\n${result.match(/<link rel="canonical"[^>]*>/)?.[0]}\nJSON-LD parses: ${Boolean(JSON.parse(result.match(/<script type="application\/ld\+json" id="guide-schema">([\s\S]*?)<\/script>/)![1]))}\nHTTP_STATUS=200\n`;
});
await writeFile(`${output}/curl-checks.txt`, curlEvidence.join('\n'));
await writeFile(`${output}/static-checks.json`, JSON.stringify({ checkedAt: new Date().toISOString(), base, routes: checks, sitemapRoutes: sitemapRoutes.length, existingRoutes: existingRoutes.length, internalLinks: links.size, internalLinksChecked: [...links].sort(), externalActions: 'No forms submitted, external requests blocked in browser' }, null, 2));
console.log(`PASS: ${checks.length} static routes, ${sitemapRoutes.length} sitemap entries, ${links.size} internal destinations, JSON-LD, metadata, forms, and curl checks.`);
