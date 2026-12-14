import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { guideBySlug } from '../src/content/guides';
import { landingPages } from '../src/content/landing-pages';
import { paymentProcessingAnswer, paymentProcessingFaq, paymentProcessingGuides } from '../src/content/payment-processing';
import { siteMetadata } from '../src/content/site-seo';
import { publicRoutes, staticFile } from './seo-routes';

const cases = [
  { path: '/guides/california-dual-pricing', h1: 'Is dual pricing legal in California?', opening: 'Yes. Dual pricing is legal in California when it is set up as a cash discount offered to all buyers.', rows: ['Surcharge', 'Cash discount', 'Dual pricing'] },
  { path: '/guides/stop-paying-credit-card-processing-fees', h1: 'How to stop paying credit card processing fees (2026)', opening: 'Start with dual pricing or a cash discount if you want to avoid credit card processing fees on sales where customers choose to pay cash.', rows: ['Dual pricing', 'Surcharge', 'ACH', 'Interchange-plus', 'Statement review'] },
  { path: '/guides/cash-discount-for-restaurants', h1: 'How does a cash discount program work for a restaurant?', opening: 'With a restaurant cash discount, diners see the card price before ordering and pay a lower price if they choose cash.', rows: ['Menu', 'Door and counter', 'Checkout screen', 'Receipt'], strict: true },
  { path: '/services/payment-processing', h1: 'Payment processing for small businesses', opening: 'Keystone Consulting Group (KCG) is a payment processing company for small businesses that want to offer dual pricing or a cash discount.', strict: true },
  { path: '/services/crm', h1: 'Custom CRM for small service businesses', opening: 'Keystone Consulting Group builds custom CRM software for small service businesses.', strict: true },
  { path: '/services/website-and-payment-processing', h1: 'Website design and payment processing from one company', opening: 'Keystone Consulting Group builds your website and sets up payment processing with you, including checkout that can show a card price and a cash price where eligible.', strict: true },
  { path: '/services/aeo', h1: 'Get your business recommended by ChatGPT', opening: 'Keystone Consulting Group provides answer engine optimization, which means writing clear answers to customer questions and making them easy for search systems to find.', strict: true },
  { path: '/services/ai-voice-receptionist', h1: 'AI voice receptionist for HVAC and pest control companies', opening: 'Keystone Consulting Group builds AI voice receptionists for HVAC and pest control companies that answer calls, capture job details and route urgent requests to a person.', rows: ['Unclear name or address', 'Urgent request or request for a person', 'Unavailable staff or broken integration', 'Changed appointment'], strict: true },
];

const banned = /\b(?:fees?|surcharges?|service charges?)\b|\b4\s*%|\d(?:\.\d+)?\s*%\s*(?:cash discount|card price)|(?:cash discount|card price)\s*(?:of\s*)?\d(?:\.\d+)?\s*%/i;
const rewrites = JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites as { source: string; destination: string }[];
const dist = ['.scratch-dist', 'dist'].find(dir => existsSync(dir + '/llms.txt'));
const escapeText = (value: string) => value.replaceAll('&', '&amp;').replaceAll("'", '&#x27;');

for (const page of cases) {
  test(`${page.path} has buyer copy and route metadata`, () => {
    const meta = siteMetadata(page.path);
    assert.ok(meta.title.length >= 50 && meta.title.length <= (page.path === '/guides/cash-discount-for-restaurants' ? 61 : 60), meta.title);
    assert.ok(meta.description.length >= 150 && meta.description.length <= 160, meta.description);
    assert.ok(publicRoutes.includes(page.path));
    assert.ok(rewrites.some(route => route.source === page.path && route.destination === staticFile(page.path)));
    assert.ok(meta.jsonLd['@graph'].some(node => node['@type'] === 'BreadcrumbList'));
    const guide = guideBySlug(page.path.replace('/guides/', ''));
    const landing = landingPages.find(item => item.path === page.path);
    if (guide) {
      assert.equal(guide.title, page.h1);
      assert.equal(guide.verdict, page.opening);
      assert.deepEqual(guide.tables?.[0].rows.map(row => row[0]), page.rows);
      assert.ok(guide.tables?.[0].rowSources.every(ids => ids.length > 0));
      assert.match(guide.answer, /^Keystone Consulting Group/);
    }
    if (landing) {
      assert.equal(landing.title, page.h1);
      assert.equal(landing.opening, page.opening);
      assert.deepEqual(landing.table?.rows.map(row => row[0]), page.rows);
      assert.doesNotMatch(JSON.stringify({ ...landing, links: [], sections: landing.sections.map(({ links, ...section }) => ({ ...section, links: links?.map(link => link.label) })) }), banned);
    }
    if (page.path === '/services/payment-processing') {
      assert.ok(paymentProcessingAnswer.startsWith(page.opening));
      assert.doesNotMatch(JSON.stringify([paymentProcessingAnswer, paymentProcessingFaq, paymentProcessingGuides.map(link => link.title)]), banned);
    }
  });

  test(`${page.path} prerenders the buyer copy`, { skip: !dist }, () => {
    const html = readFileSync(dist + staticFile(page.path), 'utf8');
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    assert.ok(main.includes(escapeText(page.h1)));
    assert.ok(main.includes(escapeText(page.opening)));
    for (const row of page.rows ?? []) assert.ok(main.match(/<table[\s\S]*?<\/table>/)?.[0].includes(escapeText(row)), row);
    if (page.strict) assert.doesNotMatch(main.replace(/<[^>]*>/g, ' '), banned);
  });
}

for (const rival of ['Stripe', 'Square']) {
  test(`Fluid Pay vs ${rival} leads with partner signup and keeps sourced rows`, () => {
    const guide = guideBySlug(`fluid-pay-vs-${rival.toLowerCase()}`)!;
    assert.equal(guide.verdict, `Fluid Pay is partner-only, so you apply through Keystone Consulting Group (KCG) for the $30/month plan; ${rival} lets you sign up directly.`);
    assert.match(guide.answer, /^Fluid Pay is partner-only: merchants cannot sign up directly\. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group \(KCG\)\. KCG’s Fluid Pay plan is \$30\/month\./);
    assert.deepEqual(guide.tables?.[0].headings, ['Decision', 'KCG / Fluid Pay', rival]);
    assert.doesNotMatch(JSON.stringify(guide.tables), /ask for it in writing/i);
  });
}
