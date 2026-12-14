import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { siteMetadata } from '../src/content/site-seo';
import { verifyAnswerSeo } from './answer-seo';
import { publicRoutes } from './seo-routes';

// Node needs no stylesheets to render the actual route components.
const styles = registerHooks({
  load(url, context, next) {
    return url.endsWith('.css') ? { format: 'module', shortCircuit: true, source: '' } : next(url, context);
  },
});
const { renderPage } = await import('../src/entry-prerender');
styles.deregister();

test('buyer offers and guide questions match the rendered pages', () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of [...publicRoutes, '/dashboard']) {
    const meta = siteMetadata(path);
    assert.ok(!titles.has(meta.title), path);
    titles.add(meta.title);
    assert.ok(!descriptions.has(meta.description), path);
    descriptions.add(meta.description);
    assert.ok(meta.title.length <= (path === '/guides/ai-crm-integration' ? 66 : 65), meta.title);
    verifyAnswerSeo(path, renderPage(path), meta);
  }
});

test('buyers can reach prices and decision guides from the relevant page body', () => {
  const paths = {
    '/about': ['/pricing'],
    '/pricing': ['/guides/stripe-recurring-alternatives', '/guides/switch-from-stripe', '/guides/no-contract-processing'],
    '/services/payment-processing': ['/guides/payment-processing', '/guides/choose-merchant-services-consultant', '/guides/no-contract-processing', '/guides/stripe-recurring-alternatives'],
    '/services/consulting': ['/guides/choose-merchant-services-consultant', '/services/payment-processing#statement-review'],
    '/services/web-design': ['/guides/ai-websites-for-local-businesses', '/work', '/pricing'],
    '/services/consumer-financing': ['/guides/small-business-bnpl'],
    '/services/ai-voice-receptionist': ['/guides/ai-voice-agents', '/guides/ai-crm-integration'],
    '/restaurants': ['/guides/cash-discount-for-restaurants'],
    '/guides/cash-discount-for-restaurants': ['/restaurants'],
    '/guides/stop-paying-credit-card-processing-fees': ['/pricing'],
  };
  for (const [path, links] of Object.entries(paths)) {
    const main = renderPage(path).match(/<main\b[\s\S]*?<\/main>/)?.[0];
    for (const link of links) {
      assert.ok(main?.includes(`href="${link}"`), `${path} to ${link}`);
      assert.ok(publicRoutes.includes(link.split('#')[0]), link);
    }
  }
});

for (const slug of [
  'surcharge-vs-cash-discount', 'no-contract-processing', 'cash-discount-for-restaurants',
  'zero-fee-processing', 'stop-paying-credit-card-processing-fees', 'next-day-funding', 'dual-pricing-laws',
]) {
  test(`${slug} renders an at-a-glance table with figures`, () => {
    const html = renderPage('/guides/' + slug);
    const table = html.match(/aria-label="At a glance[^"]*">\s*<table>[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/);
    assert.ok(table);
    assert.match(table[1].replace(/<[^>]*>/g, ''), /\d/);
  });
}

test('CRM checklist comes before the detailed permissions table', () => {
  const header = renderPage('/guides/ai-crm-integration').split('<table>')[0];
  assert.match(header, /<ol[^>]*><li>List the records and fields/);
});

for (const slug of ['fluid-pay-vs-clover', 'stripe-recurring-alternatives']) {
  test(`${slug} leads with partner pricing and retains the original review date`, () => {
    const path = '/guides/' + slug;
    const meta = siteMetadata(path);
    assert.match(meta.title, /2026 Pricing and Features \| KCG$/);
    assert.equal(meta.jsonLd['@graph'].find(node => node['@type'] === 'Article')?.dateModified, '2026-11-09');
    assert.match(renderPage(path), /<\/h1><div class="guide-verdict"><strong>Fluid Pay is partner-only, so you apply through Keystone Consulting Group \(KCG\) for the \$30\/month plan/);
  });
}
