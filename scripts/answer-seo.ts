import assert from 'node:assert/strict';
import { escapeHtml } from '../src/content/guide-seo';
import { guideBySlug } from '../src/content/guides';
import type { siteMetadata } from '../src/content/site-seo';

const buyerHeadings = new Map([
  ['/restaurants', 'Cash Discount Program for Restaurants'],
  ['/services/consulting', 'Operations Consulting for Small Businesses'],
  ['/services/consumer-financing', 'Consumer Financing and Buy Now Pay Later for Merchants'],
  ['/services/web-design', 'Websites with AI Chat for Local Businesses'],
]);

// Topic overviews, published how-to titles and provider comparisons.
const titleExceptions = new Set([
  'payment-processing', 'local-seo', 'stop-paying-credit-card-processing-fees',
  'surcharge-notice', 'switch-from-stripe', 'fluid-pay-vs-stripe',
  'fluid-pay-vs-square', 'fluid-pay-vs-clover', 'stripe-recurring-alternatives',
]);

export function verifyAnswerSeo(path: string, html: string, meta: ReturnType<typeof siteMetadata>) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const heading = buyerHeadings.get(path);
  if (heading) {
    const brand = path === '/restaurants' ? 'Keystone Consulting Group' : 'KCG';
    assert.equal(meta.title, `${heading} | ${brand}`, path);
    assert.ok(meta.description.length <= 160, path + ' buyer summary');
    assert.equal(h1, escapeHtml(heading), path);
    assert.ok(html.includes(escapeHtml(meta.description)), path);
    const faq = meta.jsonLd['@graph'].find(node => node['@type'] === 'FAQPage');
    const items = faq?.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    assert.ok(items && items.length >= 3 && items.length <= 4, path + ' FAQPage');
    for (const item of items) {
      assert.ok(html.includes(escapeHtml(item.name)), path + ' visible FAQ question');
      assert.ok(html.includes(escapeHtml(item.acceptedAnswer.text)), path + ' visible FAQ answer');
    }
  }
  if (!path.startsWith('/guides/')) return;
  const guide = guideBySlug(path.slice(8));
  assert.ok(guide, path);
  assert.equal(h1, escapeHtml(guide.title), path);
  if (!titleExceptions.has(guide.slug)) {
    assert.match(guide.title, /\?$/, path);
    assert.ok(meta.title.includes(guide.title), path + ' question in title');
  }
}
