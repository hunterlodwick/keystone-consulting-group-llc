import { SITE } from './guides';

/**
 * Single source of truth for who Keystone Consulting Group is. Every JSON-LD builder
 * (guide pages, site pages, /about) and the About page copy import from here, so the
 * legal name, location wording, people and profiles cannot drift between pages.
 *
 * Facts and where they come from (all verified 2026-12-07, see verification/about-facts.md):
 * - Legal name and state of formation: Montana Articles of Organization, Keystone Consulting Group LLC,
 *   filed with the Montana Secretary of State on 2026-03-19.
 * - Operations: Hunter Lodwick, Bluffdale, Utah; Seth Redford, Utah and Sedalia, Missouri (Hunter, 2026-12-07).
 * - Public contact details are the ones already published on the site footer.
 * - sameAs: only profiles that were opened and confirmed to belong to KCG.
 * Do not add a street address, EIN, filing number or registered-agent address here.
 */
export const BRAND_NAME = 'Keystone Consulting Group';
export const LEGAL_NAME = 'Keystone Consulting Group LLC';
export const FORMATION = { state: 'Montana', date: '2026-03-19', dateLabel: 'March 19, 2026' } as const;
export const CONTACT = { phone: '+1-801-360-9156', phoneLabel: '(801) 360-9156', email: 'info@keystoneconsultingg.com' } as const;
export const LOGO_URL = SITE + '/images/keystone-logo.svg';
export const PROFILES = ['https://www.linkedin.com/company/keystone-consulting-group-1'] as const;
export const FOUNDERS = [
  { id: SITE + '/about#hunter-lodwick', name: 'Hunter Lodwick', jobTitle: 'Owner', image: SITE + '/team/hunter.jpg', place: 'Bluffdale, Utah' },
  { id: SITE + '/about#seth-redford', name: 'Seth Redford', jobTitle: 'Owner', image: SITE + '/team/seth.jpg', place: 'Utah and Sedalia, Missouri', sameAs: ['https://www.linkedin.com/in/seth-redford-7547b7261'] },
] as const;
export const DISAMBIGUATION = 'Payments, websites and AI consulting firm operated from Utah and registered in Montana. Not affiliated with other businesses that share the Keystone Consulting Group name.';

export const ORGANIZATION_ID = SITE + '/#organization';
const areaServed = { '@type': 'Country', name: 'United States' };

/** Use the full company name when it fits the public title budget. */
export function brandTitle(base: string, max = 65) {
  const full = `${base} | ${BRAND_NAME}`;
  return full.length <= max ? full : `${base} | KCG`;
}

/** Slim node on every page; pass full=true on the home page and /about for the complete identity record. */
export function organizationNode(full = false) {
  const slim = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    alternateName: ['KCG', LEGAL_NAME],
    url: SITE,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
    areaServed,
    sameAs: [...PROFILES],
  };
  if (!full) return slim;
  return {
    ...slim,
    subjectOf: {
      '@type': 'WebSite', '@id': SITE + '/#website', name: BRAND_NAME, url: SITE,
      publisher: { '@id': ORGANIZATION_ID },
    },
    image: LOGO_URL,
    description: 'Keystone Consulting Group LLC (KCG) helps small and mid-size businesses with payment processing, websites, AI automation and Google Business Profile and local SEO. It is a Montana limited liability company operated from Utah and serves clients nationwide.',
    disambiguatingDescription: DISAMBIGUATION,
    foundingDate: FORMATION.date,
    address: { '@type': 'PostalAddress', addressLocality: 'Bluffdale', addressRegion: 'UT', addressCountry: 'US' },
    email: CONTACT.email,
    telephone: CONTACT.phone,
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: CONTACT.phone, email: CONTACT.email, areaServed: 'US', availableLanguage: 'English' }],
    founder: FOUNDERS.map(f => ({ '@id': f.id })),
  };
}

export function founderNodes() {
  return FOUNDERS.map(f => ({
    '@type': 'Person', '@id': f.id, name: f.name, jobTitle: f.jobTitle, image: f.image, url: SITE + '/about',
    worksFor: { '@id': ORGANIZATION_ID },
    ...('sameAs' in f ? { sameAs: [...f.sameAs] } : {}),
  }));
}
