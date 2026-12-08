import { landingPages } from '../src/content/landing-pages';
import { guides, guidePath } from '../src/content/guides';
import { AI_AGENT_ROUTES } from '../src/content/ai-agents';
const industries = ['restaurants', 'grocery', 'healthcare', 'ecommerce', 'salons', 'auto-repair', 'gas-stations', 'high-risk', 'nonprofits', 'b2b', 'real-estate', 'retail'];
const services = ['payment-processing', 'web-design', 'crm', 'automations', 'consulting', 'prep-to-sell', 'seo', 'google-business', 'bpo', 'consumer-financing', 'business-loans', 'pos-placement'];
export const existingRoutes = [
  { path: '/', file: 'src/App.tsx' },
  { path: '/pricing', file: 'src/pages/PricingPage.tsx' },
  { path: '/services', file: 'src/pages/ServicesPage.tsx' },
  { path: '/about', file: 'src/pages/AboutPage.tsx' },
  { path: '/work', file: 'src/pages/WorkPage.tsx' },
  { path: '/privacy', file: 'src/pages/LegalPage.tsx' },
  { path: '/terms', file: 'src/pages/LegalPage.tsx' },
  ...services.map(slug => ({ path: `/services/${slug}`, file: 'src/pages/ServicesPage.tsx' })),
  ...landingPages.map(page => ({ path: page.path, file: 'src/content/landing-pages.ts' })),
  ...AI_AGENT_ROUTES.map(path => ({ path, file: 'src/pages/AiAgentsPage.tsx' })),
  ...industries.map(slug => ({ path: `/${slug}`, file: 'src/pages/IndustryPageTemplate.tsx' })),
];
export const newRoutes = ['/guides', ...guides.map(g => guidePath(g.slug))];

export const publicRoutes = [...existingRoutes.map(r => r.path), ...newRoutes];
export const staticFile = (path: string) => path === '/' ? '/index.html' : `${path}.html`;
