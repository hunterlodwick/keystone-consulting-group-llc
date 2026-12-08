import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { landingPages } from '../src/content/landing-pages';
import { siteMetadata } from '../src/content/site-seo';

const base = 'http://127.0.0.1:4187';
const width = 375;
const paths = [
  '/services', '/services/payment-processing', '/services/crm',
  ...landingPages.map(page => page.path),
  ...['california-dual-pricing', 'cash-discount-for-restaurants', 'stop-paying-credit-card-processing-fees', 'fluid-pay-vs-stripe', 'fluid-pay-vs-square'].map(slug => `/guides/${slug}`),
];
const output = 'verification/screens';
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width, height: 812 }, reducedMotion: 'reduce' });
  await context.route('**/*', route => {
    const request = route.request();
    const url = new URL(request.url());
    return url.origin === base && request.method() === 'GET' && !url.pathname.startsWith('/api/')
      ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  for (const path of paths) {
    const response = await page.goto(base + path, { waitUntil: 'networkidle' });
    assert.equal(response?.status(), 200, path);
    assert.equal(await page.locator('h1').count(), 1, path);
    assert.equal(await page.title(), siteMetadata(path).title);
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      overflowingTables: [...document.querySelectorAll('.guide-table-scroll')]
        .filter(element => element.scrollWidth > element.clientWidth).length,
    }));
    assert.equal(dimensions.viewport, width);
    assert.equal(dimensions.document, width, `${path}: document width`);
    assert.equal(dimensions.overflowingTables, 0, `${path}: table width`);
    const name = path.slice(1).replaceAll('/', '-');
    await page.screenshot({ path: `${output}/${name}-375.png`, fullPage: true, animations: 'disabled' });
    console.log(`PASS ${path}: ${dimensions.document}px, no table overflow`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
