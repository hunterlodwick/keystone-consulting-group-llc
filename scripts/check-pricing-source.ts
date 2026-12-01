// Read-only source verification. Does not package or replace production artifacts.
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';
import { publicRoutes, staticFile } from './seo-routes';
import { siteMetadata, siteMetadataMarkup } from '../src/content/site-seo';
import { sitemapEntries } from './sitemap-dates';

const baseline = process.env.SEO_BASELINE_DIR;
assert.ok(baseline, 'Set SEO_BASELINE_DIR to a pristine HEAD build');
const cacheDir = await mkdtemp(join(tmpdir(), 'kcg-source-check-'));
const renderer = await createServer({ configLoader: 'runner', cacheDir, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { renderPage } = await renderer.ssrLoadModule('/src/entry-prerender.tsx');
  for (const path of [...publicRoutes.filter(path => path !== '/pricing'), '/dashboard']) {
    const before = await readFile(join(baseline, staticFile(path)), 'utf8');
    const body = before.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/)?.[1];
    assert.equal(renderPage(path), body, `${path}: unchanged rendered content`);
    assert.ok(before.includes(siteMetadataMarkup(path)), `${path}: unchanged metadata`);
  }
  const metadata = siteMetadata('/pricing');
  assert.equal(metadata.canonical, 'https://www.keystoneconsultingg.com/pricing');
  for (const path of publicRoutes.filter(path => path !== '/pricing')) {
    assert.notEqual(metadata.title, siteMetadata(path).title);
    assert.notEqual(metadata.description, siteMetadata(path).description);
  }
  assert.ok(metadata.jsonLd['@graph'].some(node => node['@type'] === 'Service' && node.url === metadata.canonical));
  const markup = siteMetadataMarkup('/pricing');
  assert.ok(markup.includes(`<meta property="og:url" content="${metadata.canonical}"`));
  const pricing = renderPage('/pricing');
  assert.equal((pricing.match(/<h1[ >]/g) ?? []).length, 1);
  assert.ok(pricing.includes('Pricing built around your business'));
  assert.ok(pricing.includes('$30/month') && pricing.includes('not an all-in processing claim'));
  assert.ok(!pricing.includes('—'));
  for (const [, href] of pricing.matchAll(/href="(\/[^"#?]*)"/g)) assert.ok(publicRoutes.includes(href), href);
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  assert.equal(config.rewrites.find((r: { source: string }) => r.source === '/pricing' || r.source === '/(.*)').destination, '/pricing.html');
  const counts: Record<string, number> = {};
  for (const { modified } of sitemapEntries()) counts[modified ?? 'omitted'] = (counts[modified ?? 'omitted'] ?? 0) + 1;
  console.log('PASS: 80 existing public pages and dashboard match pristine HEAD rendering and metadata; pricing content, links and rewrite verified.');
  console.log('Sitemap date distribution:', JSON.stringify(counts));
} finally {
  await renderer.close();
  await rm(cacheDir, { recursive: true, force: true });
}
