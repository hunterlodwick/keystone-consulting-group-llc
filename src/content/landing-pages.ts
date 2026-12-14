type Link = { href: string; label: string };
type Landing = {
  path: string;
  label: string;
  title: string;
  seoTitle: string;
  description: string;
  opening: string;
  sections: { heading: string; body?: string; steps?: { label: string; text: string }[]; links?: Link[] }[];
  fit?: { for: string; against: string };
  table?: { heading: string; headings: string[]; rows: string[][] };
  faq: { question: string; answer: string }[];
  links: Link[];
};

export const landingPages: Landing[] = [
  {
    path: '/services/website-and-payment-processing',
    label: 'Website design and payments',
    title: 'Website design and payment processing from one company',
    seoTitle: 'Website Design and Payment Processing Together',
    description: 'Work with one team to build your small business website and set up payment processing. Plan the checkout, test customer payments and review dual pricing.',
    opening: 'Keystone Consulting Group builds your website and sets up payment processing with you, including checkout that can show a card price and a cash price where eligible.',
    sections: [
      { heading: 'What you get from one team', body: 'We build business websites with storefronts or booking paths. We also review your merchant statement, compare payment options and work with the processor on checkout setup and disclosures.' },
      { heading: 'How it works', steps: [
        { label: 'Discovery', text: 'Walk us through what you sell, how customers order or book, and where they pay today.' },
        { label: 'Build', text: 'We build the website around the order or booking path you need.' },
        { label: 'Checkout setup', text: 'Agree how customers pay. If you want dual pricing, review eligibility and check where you can show both prices.' },
        { label: 'Go-live', text: 'Test the order or booking path and the payment before approving launch.' },
      ] },
      { heading: 'Examples from our work', body: 'We built an online storefront that accepts cards for Prism Silks and a website with appointment booking for Sego Flooring SWFL.', links: [{ href: '/work', label: 'See the projects on our work page' }] },
    ],
    fit: {
      for: 'Small businesses that need a store or booking website and want to review payment processing as part of the build.',
      against: 'Teams keeping their website and checkout as they are can start with a review of the website or payment processing alone.',
    },
    faq: [
      { question: 'Can we keep our current processor?', answer: 'Bring your processor and checkout details to discovery. We can compare keeping the setup with changing it before you agree to a build.' },
      { question: 'Can my website show both a cash price and a card price?', answer: 'That depends on how you take payment, which rules apply and what your processor supports. Review the prices customers will see before launch.' },
    ],
    links: [
      { href: '/services/web-design', label: 'Website builds' },
      { href: '/services/payment-processing', label: 'Payment processing' },
      { href: '/pricing', label: 'Website quotes and Fluid Pay pricing' },
      { href: '/guides/embedded-checkout', label: 'Compare embedded and hosted checkout' },
    ],
  },
  {
    path: '/services/aeo',
    label: 'Answer engine optimization',
    title: 'Get your business recommended by ChatGPT',
    seoTitle: 'Get Your Business Recommended by ChatGPT Search',
    description: 'Keystone Consulting Group reviews how AI search can find your website and helps publish clear answers about your services, coverage and how customers can book.',
    opening: 'Keystone Consulting Group provides answer engine optimization, which means writing clear answers to customer questions and making them easy for search systems to find.',
    sections: [
      { heading: 'How AI search finds sources', body: 'OpenAI uses OAI-SearchBot for ChatGPT search. OpenAI says search ranking depends on factors that help it find reliable, relevant information. Google says a page must be indexed and eligible for a search snippet to appear as a supporting link in its AI features.', links: [
        { href: 'https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt', label: 'OpenAI’s ChatGPT search documentation' },
        { href: 'https://developers.openai.com/api/docs/bots', label: 'OpenAI’s crawler documentation' },
        { href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', label: 'Google’s documentation for AI search features' },
      ] },
      { heading: 'What we check and improve', body: 'We inspect indexing, internal links and redirects, then prioritize what needs attention. We write answers to questions about where you work, when you’re open, what a service includes and how customers can book. The visible copy and structured data should agree.' },
      { heading: 'What we checked on our own website', body: 'We checked that our crawler rules allow AI search crawlers and that key content appears in the HTML before JavaScript runs. We also reviewed canonical URLs, sitemap entries and the source links on our guides.' },
    ],
    faq: [
      { question: 'Can I pay to guarantee a recommendation in ChatGPT?', answer: 'OpenAI says top placement in ChatGPT search cannot be guaranteed. We work on crawl access and information customers can verify on your site.' },
      { question: 'Do I need special markup for Google’s AI features?', answer: 'Google says its standard search guidelines apply. Start with indexable pages and useful copy that matches your structured data.' },
    ],
    links: [
      { href: '/services/seo', label: 'SEO services' },
      { href: '/guides/chatgpt-recommendations', label: 'How ChatGPT finds businesses' },
      { href: '/guides/ai-search-seo', label: 'How SEO applies to AI search' },
      { href: '/guides/faq-schema', label: 'What FAQ markup can do' },
      { href: '/guides/local-seo', label: 'Local SEO and AI search guide' },
    ],
  },
  {
    path: '/services/ai-voice-receptionist',
    label: 'AI voice receptionist',
    title: 'AI voice receptionist for HVAC and pest control companies',
    seoTitle: 'AI Voice Agents for Small Service Businesses',
    description: 'Keystone Consulting Group builds AI voice receptionists for HVAC and pest control companies that answer calls, capture job details and route urgent requests.',
    opening: 'Keystone Consulting Group builds AI voice receptionists for HVAC and pest control companies that answer calls, capture job details and route urgent requests to a person.',
    sections: [
      { heading: 'HVAC calls', body: 'Set up intake for a system that stopped heating or cooling, a maintenance request or a change to an appointment. Collect the caller’s name, callback number, service address and what happened. Route calls that meet your urgent-call rules to the person your team designates.' },
      { heading: 'Pest control calls', body: 'Set up intake for a new pest sighting, a follow-up visit or a change to an appointment. Ask what the caller saw, where they saw it and how to reach them. Send cases that need treatment advice or a staff decision to a person.' },
    ],
    table: {
      heading: 'What to check before taking live calls',
      headings: ['Call scenario', 'What to check'],
      rows: [
        ['Unclear name or address', 'The receptionist confirms what it heard and records the corrected details.'],
        ['Urgent request or request for a person', 'The call reaches the agreed person, with the intake details passed along.'],
        ['Unavailable staff or broken integration', 'The caller can leave a callback request and hears only timing your team has approved.'],
        ['Changed appointment', 'Verify the resulting calendar entry or staff message against the caller’s request.'],
      ],
    },
    fit: {
      for: 'Service teams with routine intake questions, clear transfer rules and someone to handle exceptions.',
      against: 'Calls that need immediate human judgment or a response your team cannot staff should go through a human-led line.',
    },
    faq: [
      { question: 'What happens if no one can take the transfer?', answer: 'Set an approved fallback, such as taking a callback request, and agree what the receptionist can say about timing.' },
      { question: 'What should we test first?', answer: 'Start with a narrow set of calls. Check the call, the resulting record and whether the handoff reaches the right person.' },
    ],
    links: [
      { href: '/services/automations', label: 'AI implementation services' },
      { href: '/guides/ai-voice-agents', label: 'How to evaluate AI voice agents' },
      { href: '/guides/ai-human-handoff', label: 'When to transfer to a person' },
      { href: '/guides/ai-crm-integration', label: 'What to check before connecting your CRM' },
    ],
  },
];
