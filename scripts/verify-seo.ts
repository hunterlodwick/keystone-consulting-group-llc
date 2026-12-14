import { verifyAnswerSeo } from './answer-seo';
import { landingPages } from '../src/content/landing-pages';
import { brandTitle } from '../src/content/organization';
import { aboutFaq } from '../src/content/about';
import { isContentDate, sitemapEntries } from './sitemap-dates';
import { paymentProcessingAnswer, paymentProcessingFaq, paymentProcessingGuides } from '../src/content/payment-processing';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { guides, guidePath, guideReviewed, SITE, topics } from '../src/content/guides';
import { escapeHtml } from '../src/content/guide-seo';
import { stateDetails } from '../src/content/guide-states';
import { siteMetadata } from '../src/content/site-seo';
import { publicRoutes, staticFile } from './seo-routes';

// Always verify build artifacts without requiring a server or browser.
// Set SEO_PREVIEW_URL to a local preview to additionally run HTTP/browser checks.
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const titles = new Set<string>();
const descriptions = new Set<string>();
const internalLinks = new Map<string, Set<string>>();
const stateNamesByPath = new Map(stateDetails.map(({ name, slug }) => [guidePath(`${slug}-dual-pricing`), name]));
function verifyImages(html: string, path: string) {
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    const alt = image[0].match(/\salt="([^"]*)"/)?.[1];
    assert.ok(alt !== undefined && (alt.trim() || (alt === '' && /\saria-hidden="true"/.test(image[0]))), `${path}: invalid image alt in ${image[0]}`);
  }
}

for (const path of [...publicRoutes, '/dashboard']) {
  const html = await readFile(`dist${staticFile(path)}`, 'utf8');
  if (path !== '/dashboard') {
    const links = new Set<string>();
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(href, SITE + path);
      if (target.origin === SITE && target.pathname !== path) links.add(target.pathname);
    }
    internalLinks.set(path, links);
  }
  const expected = siteMetadata(path);
  verifyImages(html, path);
  assert.match(html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '', /href="\/guides"/, `${path}: header must link to guides`);
  assert.ok(expected.title.length >= 30 && expected.title.length <= (path === '/guides/ai-crm-integration' ? 66 : 65), `${path}: title length`);
  assert.match(expected.title, /Keystone Consulting Group|\bKCG\b/, `${path}: title brand`);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${path}: one h1`);
  assert.equal((html.match(/<title>/g) ?? []).length, 1, path);
  assert.ok(html.includes(`<title>${escapeHtml(expected.title)}</title>`), path);
  if (path === '/' || path === '/services/payment-processing') {
    assert.ok(expected.title.includes('Keystone Consulting Group'), `${path}: full brand name in title`);
  }
  assert.ok(!titles.has(expected.title), `${path}: duplicate title`);
  titles.add(expected.title);
  assert.ok(!descriptions.has(expected.description), `${path}: duplicate description`);
  descriptions.add(expected.description);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, path);
  assert.ok(html.includes(`<link rel="canonical" href="${expected.canonical}"`), path);
  for (const [attribute, name, value] of [
    ['name', 'description', expected.description],
    ['property', 'og:title', expected.title],
    ['name', 'twitter:title', expected.title],
    ['property', 'og:description', expected.description],
    ['property', 'og:url', expected.canonical],
  ]) assert.ok(html.includes(`<meta ${attribute}="${name}" content="${escapeHtml(value)}"`), `${path}: ${name}`);
  const shareImage = SITE + '/images/keystone-share-v1.jpg';
  const previews = [...html.matchAll(/<meta property="og:image" content="([^"]+)"\s*\/>/g)].map(match => match[1]);
  assert.deepEqual(previews, path === '/dashboard' ? [] : [shareImage], `${path}: branded preview image`);
  if (path !== '/dashboard') {
    assert.ok(html.includes(`<meta name="twitter:image" content="${shareImage}"`), `${path}: matching Twitter image`);
    assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"'), `${path}: large preview card`);
  }
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(schemas.length, 1, path);
  const jsonLd: typeof expected.jsonLd = JSON.parse(schemas[0][1]);
  assert.deepEqual(jsonLd, expected.jsonLd, path);
  verifyAnswerSeo(path, html, expected);
  if (path === '/' || stateNamesByPath.has(path)) {
    const organization = jsonLd['@graph'].find(node => node['@type'] === 'Organization');
    assert.deepEqual(organization?.alternateName, ['KCG', 'Keystone Consulting Group LLC'], `${path}: organization alternate names`);
  }
  assert.equal(html.includes('<meta name="robots" content="noindex"'), path === '/dashboard', path);
  const rewrite = config.rewrites.find((r: { source: string }) => r.source === path);
  assert.equal(rewrite?.destination, staticFile(path), `${path}: exact rewrite`);
  assert.match(html, /<script[^>]+type="module"[^>]+src="\/assets\//, `${path}: client entry retained`);
  const page = guides.find(g => guidePath(g.slug) === path);
  if (page) {
    assert.ok(html.includes(escapeHtml(page.answer)), `${path}: first answer`);
    assert.ok(html.includes(`Last reviewed <time dateTime="${guideReviewed(page)}">${guideReviewed(page)}</time>`), `${path}: review date`);
    if (page.legal && page.reviewed === '2026-12-07') {
      assert.ok(html.includes('reviewed December 7, 2026.'), `${path}: legal note review date`);
    }
    assert.equal(expected.jsonLd['@graph'].find(node => node['@type'] === 'Article')?.dateModified, guideReviewed(page), `${path}: Article dateModified`);
    if (page.kind === 'comparison') assert.ok(page.answer.includes('Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG).'), `${path}: partner application in first answer`);
    if (page.kind === 'state') {
      const name = stateNamesByPath.get(path);
      assert.ok(name, `${path}: state name`);
      const title = `Is dual pricing legal in ${name}?`;
      assert.equal(page.title, title, `${path}: state guide title`);
      assert.equal(expected.title, brandTitle(`${title} 2026 Guide`), `${path}: state metadata title`);
      assert.ok(expected.title.length >= 48 && expected.title.length <= 60, `${path}: state title length`);
      assert.ok(expected.description.length >= 150 && expected.description.length <= 160, `${path}: state description length`);
      assert.equal(page.faq[0]?.question, page.title, `${path}: first FAQ question`);
      assert.equal(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1], escapeHtml(page.title), `${path}: state H1`);
      assert.ok(page.verdict || page.answer.startsWith('Short answer: '));
    }
    if (page.kind === 'comparison') {
      assert.ok(page.faq.some(f => f.answer.includes('the provider they apply with')));
      const signup = page.faq.find(f => f.question === 'How do I sign up for Fluid Pay?');
      assert.ok(signup, `${path}: Fluid Pay signup FAQ`);
      assert.ok(html.includes(escapeHtml(signup.question)) && html.includes(escapeHtml(signup.answer)), `${path}: visible signup FAQ`);
      const faq = expected.jsonLd['@graph'].find(node => node['@type'] === 'FAQPage');
      assert.ok((faq?.mainEntity as { name: string }[] | undefined)?.some(entry => entry.name === signup.question), `${path}: signup question in FAQPage schema`);
    }
    if (page.kind === 'question' || page.slug === 'fluid-pay-vs-clover' || page.slug === 'stripe-recurring-alternatives') {
      const words = page.answer.trim().split(/\s+/).length;
      assert.ok(words >= 40 && words <= 60, `${path}: 40-60 word direct answer`);
    }
    assert.ok(!JSON.stringify(page).includes('—'));
  }
  const landing = landingPages.find(page => page.path === path);
  if (landing) {
    assert.ok(expected.title.length >= 50 && expected.description.length >= 150 && expected.description.length <= 160, path);
    assert.ok(html.includes(escapeHtml(landing.opening)), `${path}: visible opening`);
    for (const type of ['Service', 'BreadcrumbList', 'FAQPage']) {
      assert.ok(jsonLd['@graph'].some(node => node['@type'] === type), `${path}: ${type} schema`);
    }
    for (const item of landing.faq) assert.ok(html.includes(escapeHtml(item.question)) && html.includes(escapeHtml(item.answer)), path);
  }
  if (path === '/services/payment-processing') {
    const words = paymentProcessingAnswer.trim().split(/\s+/).length;
    assert.ok(words >= 40 && words <= 60, 'Payment service: 40-60 word direct answer');
    assert.ok(html.includes(escapeHtml(paymentProcessingAnswer)), 'Payment service: prerendered answer');
    const faq = expected.jsonLd['@graph'].find(node => node['@type'] === 'FAQPage');
    assert.ok(faq, 'Payment service: FAQPage schema');
    assert.ok(paymentProcessingFaq.length >= 4 && paymentProcessingFaq.length <= 6);
    assert.deepEqual(faq.mainEntity, paymentProcessingFaq.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })));
    for (const { question, answer } of paymentProcessingFaq) {
      assert.ok(html.includes(escapeHtml(question)) && html.includes(escapeHtml(answer)), 'Payment service: visible FAQ matches schema');
    }
    for (const { slug } of paymentProcessingGuides) {
      assert.ok(guides.some(guide => guide.slug === slug), slug);
      assert.ok(html.includes(`href="${guidePath(slug)}"`), slug);
    }
    assert.ok(!JSON.stringify([paymentProcessingAnswer, paymentProcessingFaq]).includes('—'));
  }
  if (path === '/') {
    const site = jsonLd['@graph'].find(node => node['@type'] === 'Organization')?.subjectOf;
    assert.deepEqual(site, {
      '@type': 'WebSite', '@id': SITE + '/#website', name: 'Keystone Consulting Group',
      url: SITE, publisher: { '@id': SITE + '/#organization' },
    });
    for (const tag of ['main', 'footer']) {
      assert.ok(html.match(new RegExp(`<${tag}[\\s\\S]*?</${tag}>`))?.[0].includes('href="/guides"'), `${tag}: guide link`);
    }
    assert.ok(expected.jsonLd['@graph'].some(g => g['@type'] === 'ProfessionalService'));
  }
  if (path === '/about') {
    assert.ok(expected.description.length >= 150 && expected.description.length <= 160);
    for (const type of ['AboutPage', 'BreadcrumbList', 'FAQPage']) {
      assert.ok(jsonLd['@graph'].some(node => node['@type'] === type), `About schema: ${type}`);
    }
    assert.equal(jsonLd['@graph'].filter(node => node['@type'] === 'Person').length, 2);
    for (const { question, answer } of aboutFaq) {
      assert.ok(html.includes(escapeHtml(question)) && html.includes(escapeHtml(answer)));
    }
  }
  if (path === '/guides') {
    const list = expected.jsonLd['@graph'].find(g => g['@type'] === 'ItemList');
    assert.ok(list);
    assert.deepEqual((list.itemListElement as { url: string }[]).map(item => item.url), guides.map(g => SITE + guidePath(g.slug)));
  }
}
// A sitemap entry alone doesn't give a visitor a path to the page.
const reachable = new Set(['/']);
for (const path of reachable) {
  for (const target of internalLinks.get(path) ?? []) {
    if (internalLinks.has(target)) reachable.add(target);
  }
}
assert.deepEqual(publicRoutes.filter(path => !reachable.has(path)), [], 'Unreachable from the homepage');
const notFound = await readFile('dist/404.html', 'utf8');
verifyImages(notFound, '/404');
assert.ok(notFound.includes(`<title>${brandTitle('Page not found')}</title>`));
assert.match(notFound, /<h1>Page not found<\/h1>/);
assert.match(notFound, /<meta name="robots" content="noindex"/);
assert.doesNotMatch(notFound, /rel="canonical"/);
assert.match(notFound.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '', /href="\/guides"/);
const shareJpeg = await readFile('dist/images/keystone-share-v1.jpg');
assert.equal(shareJpeg.subarray(0, 3).toString('hex'), 'ffd8ff', 'branded share image is a built JPEG');
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(locations.sort(), publicRoutes.map(path => SITE + path).sort());
assert.ok(!sitemap.includes('/dashboard'));
const expectedDates = new Map(sitemapEntries().map(entry => [SITE + entry.path, entry.modified]));
for (const match of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/g)) {
  const date = match[2].match(/^<lastmod>([^<]+)<\/lastmod>$/)?.[1];
  assert.ok(match[2] === '' || (date && isContentDate(date)), `${match[1]}: valid optional lastmod`);
  assert.equal(date, expectedDates.get(match[1]), `${match[1]}: lastmod comes from content or source history, never build time`);
}
const pricing = await readFile('dist/pricing.html', 'utf8');
const home = await readFile('dist/index.html', 'utf8');
assert.notEqual(pricing.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0], home.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0]);
assert.ok(pricing.includes('$30/month') && pricing.includes('not an all-in processing claim'));
const llms = await readFile('dist/llms.txt', 'utf8');
const readingList = new Set([...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(([, url]) => url));
for (const href of readingList) {
  const url = new URL(href);
  assert.ok(url.origin === SITE && publicRoutes.includes(url.pathname), `Unknown llms link: ${href}`);
}
for (const path of ['/about', '/pricing', '/services/payment-processing', '/restaurants',
  '/services/consulting', '/services/web-design', '/services/consumer-financing',
  ...landingPages.map(page => page.path), '/guides/stop-paying-credit-card-processing-fees',
  '/guides/stripe-recurring-alternatives', '/guides/no-contract-processing', '/guides/small-business-bnpl']) {
  assert.ok(readingList.has(SITE + path), `${path}: llms link`);
}
const hub = await readFile(`dist${staticFile('/guides')}`, 'utf8');
for (const slug of ['cash-discount-for-restaurants', 'choose-merchant-services-consultant', 'ai-websites-for-local-businesses', 'zero-fee-processing']) {
  const page = guides.find(g => g.slug === slug)!;
  assert.ok(page, `${slug}: buyer question exists`);
  assert.ok(page.sections.length >= 3 && page.sections.length <= 5, `${slug}: section count`);
  assert.ok(page.tables?.length || page.sections[0].bullets?.length, `${slug}: opening checklist`);
  assert.ok(llms.includes(SITE + guidePath(slug)), `${slug}: llms link`);
  assert.ok(hub.includes(`href="${guidePath(slug)}"`), `${slug}: hub link`);
  const pillar = await readFile(`dist${staticFile(guidePath(topics[page.topic].slug))}`, 'utf8');
  assert.ok(pillar.includes(`href="${guidePath(slug)}"`), `${slug}: pillar link`);
}
const robots = await readFile('dist/robots.txt', 'utf8');
for (const bot of ['*', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'Perplexity-User', 'Applebot-Extended', 'CCBot']) {
  assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /\n`), bot);
}
assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`));
console.log(`PASS: ${publicRoutes.length} public static files plus noindex dashboard; unique metadata, canonical, h1, JSON-LD, rewrites, guide answers, sitemap and robots.`);
if (process.env.SEO_PREVIEW_URL) {
  assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(process.env.SEO_PREVIEW_URL).hostname), 'Verification must use a local preview');
  await import('./verify-seo-served');
} else {
  console.log('HTTP/client/mobile checks not run. Set SEO_PREVIEW_URL to a local preview server to enable them.');
}
