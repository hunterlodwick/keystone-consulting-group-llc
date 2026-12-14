import { buyerOffers } from '../src/content/buyer-offers';
import { landingPages } from '../src/content/landing-pages';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { createServer } from 'vite';
import { guides, guidePath, SITE } from '../src/content/guides';
import { escapeHtml } from '../src/content/guide-seo';
import { siteMetadataMarkup } from '../src/content/site-seo';
import { sitemapEntries } from './sitemap-dates';
import { publicRoutes, staticFile } from './seo-routes';

const shell = await readFile('dist/index.html', 'utf8');
const unique = new Set(guides.map(g => g.slug));
if (unique.size !== guides.length) throw new Error('Duplicate guide slug');
for (const page of guides) {
  for (const slug of page.related) if (!unique.has(slug)) throw new Error(`Broken related link: ${page.slug} -> ${slug}`);
  if (page.kind === 'question') {
    const words = page.answer.trim().split(/\s+/).length;
    if (words < 40 || words > 60) throw new Error(`${page.slug}: first answer has ${words} words, expected 40-60`);
  }
  if (JSON.stringify(page).includes('—')) throw new Error(`Em dash in ${page.slug}`);
}
const baseShell = shell.replace(/<title>[\s\S]*?<\/title>/g, '').replace(/<meta\s+(?:name="(?:description|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g, '');
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const cacheDir = await mkdtemp(join(tmpdir(), 'kcg-prerender-'));
const renderer = await createServer({ configLoader: 'runner', cacheDir, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { renderPage } = await renderer.ssrLoadModule('/src/entry-prerender.tsx');
  for (const route of [...publicRoutes, '/dashboard', '/404']) {
    const content = renderPage(route);
    const html = baseShell.replace('</head>', `${siteMetadataMarkup(route)}\n<noscript><style>.animate-on-scroll{opacity:1!important;transform:none!important}</style></noscript>\n</head>`).replace('<div id="root"></div>', `<div id="root">${content}</div>`).replace('<html lang="en">', '<html lang="en" data-theme="light">');
    if (!html.includes('<h1') || (route !== '/404' && !html.includes('application/ld+json')) || !html.includes(content)) throw new Error(`Invalid static HTML: ${route}`);
    const file = `dist${staticFile(route)}`;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    const match = config.rewrites.find((r: { source: string }) => r.source === route);
    if (route !== '/404' && match?.destination !== staticFile(route)) throw new Error(`Missing or shadowed static rewrite for ${route}`);
  }
} finally {
  await renderer.close();
  await rm(cacheDir, { recursive: true, force: true });
}
const xml = (value: string) => escapeHtml(value);
const entries = sitemapEntries();
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(r => `  <url><loc>${xml(SITE + r.path)}</loc>${r.modified ? `<lastmod>${r.modified}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
const bots = ['*', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Bingbot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'Perplexity-User', 'Applebot-Extended', 'CCBot'];
await writeFile('dist/robots.txt', bots.map(bot => `User-agent: ${bot}\nAllow: /\n`).join('\n') + `\nSitemap: ${SITE}/sitemap.xml\n`);
const readingList = [
  'stop-paying-credit-card-processing-fees', 'zero-fee-processing', 'dual-pricing-laws',
  'cash-discount-for-restaurants', 'choose-merchant-services-consultant', 'no-contract-processing',
  'stripe-recurring-alternatives', 'switch-from-stripe', 'fluid-pay-vs-stripe', 'fluid-pay-vs-square',
  'fluid-pay-vs-clover', 'small-business-bnpl', 'ai-websites-for-local-businesses', 'website-cost',
  'ai-voice-agents', 'ai-crm-integration', 'chatgpt-recommendations',
];
const guideLinks = readingList.map(slug => {
  const page = guides.find(g => g.slug === slug);
  if (!page) throw new Error(`Missing guide for llms.txt: ${slug}`);
  return `- [${page.title}](${SITE}${guidePath(slug)})`;
});
await writeFile('dist/llms.txt', `# Keystone Consulting Group

> KCG serves merchants and business owners nationwide with payment processing, websites, AI automation and local SEO.

Keystone Consulting Group LLC is a Montana company operated from Utah. Hunter Lodwick and Seth Redford own KCG. KCG has no affiliation with other firms that share its name.

Merchants apply for Fluid Pay through a partner such as KCG. The $30/month plan price is separate from the total cost of processing. Ask for the full processing costs and cancellation terms in writing. Confirm eligibility and timing for next-day funding. Flexxbuy is one option for customer financing. KCG does not guarantee approval, savings, rankings or AI citations.

## Start here

- [About Keystone Consulting Group](${SITE}/about)
- [Services](${SITE}/services)
- [Pricing and plan terms](${SITE}/pricing)
- [Examples of our work](${SITE}/work)
- [Business guides](${SITE}/guides)
${guides.filter(g => g.kind === 'pillar').map(g => `- [${g.title}](${SITE}${guidePath(g.slug)}): ${g.description}`).join('\n')}

## Services for business owners

- [Dual pricing and payment processing](${SITE}/services/payment-processing)
${Object.entries(buyerOffers).map(([path, offer]) => `- [${offer.title}](${SITE}${path})`).join('\n')}
${landingPages.map(page => `- [${page.label}](${SITE}${page.path})`).join('\n')}

## Practical decisions

${guideLinks.join('\n')}

## Contact and policies

- [Book a call](${SITE}/#book-a-call)
- [Privacy](${SITE}/privacy)
- [Terms](${SITE}/terms)

Legal guides provide general information. Check the sources and review date on each page and seek legal advice for your situation.
`);
await writeFile('dist/seo-manifest.json', JSON.stringify(entries, null, 2));
console.log(`Prerendered ${publicRoutes.length} public routes plus the noindex dashboard and 404 page. Sitemap: ${entries.length} canonical routes.`);
