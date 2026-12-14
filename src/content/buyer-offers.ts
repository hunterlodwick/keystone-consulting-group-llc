type Offer = {
  title: string;
  answer: string;
  faq: { question: string; answer: string }[];
  links: { href: string; label: string }[];
};

export const buyerOffers = {
  '/restaurants': {
    title: 'Cash Discount Program for Restaurants',
    answer: 'KCG helps restaurants offer a cash discount through the Edge Program. We check that diners see both prices before they order and pay the right total.',
    links: [
      { href: '/guides/cash-discount-for-restaurants', label: 'Check your menu and receipts for cash discounts' },
      { href: '/services/payment-processing', label: 'How the Edge Program works' },
    ],
    faq: [
      { question: 'When should diners see both prices?', answer: 'Show the card and cash prices before diners order. Keep the prices consistent at the table, at the counter and online.' },
      { question: 'What does KCG use for restaurant cash discounts?', answer: 'KCG uses Payments Hub in the Edge Program to show both prices before payment.' },
      { question: 'How do we check the setup before launch?', answer: 'Test cash and card payments, tips, split checks, takeout orders and refunds. Compare each receipt with the total the diner approved.' },
    ],
  },
  '/services/consulting': {
    title: 'Operations Consulting for Small Businesses',
    answer: 'KCG helps small business owners spot repeat charges and extra work. We follow a job from the first call to payment and help you decide what to fix first.',
    links: [
      { href: '/guides/choose-merchant-services-consultant', label: 'How to choose a merchant services consultant' },
      { href: '/services/payment-processing#statement-review', label: 'What we check on your processing statement' },
      { href: '/about', label: 'Meet the owners of KCG' },
    ],
    faq: [
      { question: 'Where does an operations review start?', answer: 'We trace a sample job through your current process, looking for recurring charges, repeated steps and quotes that go unanswered.' },
      { question: 'What if I only need help with payment processing?', answer: 'Start with a free statement review. KCG compares your current costs with a written proposal so you can see whether switching makes sense.' },
      { question: 'Do we need to buy new software?', answer: 'We compare changes to your current process with configuring existing tools or building something new. A checklist may be enough.' },
      { question: 'How do we decide what to change first?', answer: 'We check which changes depend on account access, staff time or earlier work. We then agree who is responsible and how to measure the result.' },
    ],
  },
  '/services/consumer-financing': {
    title: 'Consumer Financing and Buy Now Pay Later for Merchants',
    answer: 'KCG helps small businesses offer buy now, pay later at checkout or with a quote. We review merchant costs and funding terms for options such as Flexxbuy.',
    links: [
      { href: '/guides/small-business-bnpl', label: 'What to check before offering buy now, pay later' },
      { href: '/services/payment-processing', label: 'Compare payment processing options' },
    ],
    faq: [
      { question: 'Which financing programs can we discuss with KCG?', answer: 'Flexxbuy is one option. We check whether a program fits your industry and typical purchase size.' },
      { question: 'Who decides whether a customer qualifies?', answer: 'The financing provider sets approval criteria and customer pricing. Approval depends on the application.' },
      { question: 'When can we expect payment?', answer: 'Check the funding conditions in the provider agreement. Some transactions may require proof of completion before the provider releases funds.' },
    ],
  },
  '/services/web-design': {
    title: 'Websites with AI Chat for Local Businesses',
    answer: 'KCG builds websites for local businesses with optional AI chat or voice support. The assistant can answer approved questions and book on a connected calendar.',
    links: [
      { href: '/guides/ai-websites-for-local-businesses', label: 'How to check an AI-built website before launch' },
      { href: '/work', label: 'See websites we built' },
      { href: '/pricing', label: 'What goes into a website quote' },
    ],
    faq: [
      { question: 'What can the AI assistant answer?', answer: 'It can answer routine questions using approved business information. Staff handle private account reviews and decisions that need human judgement.' },
      { question: 'Can visitors book from the website?', answer: 'Yes, with an agreed calendar connection the assistant can book appointments.' },
      { question: 'What costs continue after launch?', answer: 'We identify hosting and any third-party assistant fees separately in the project scope.' },
    ],
  },
} satisfies Record<string, Offer>;

export function buyerOffer(path: string): Offer | undefined {
  return Object.hasOwn(buyerOffers, path) ? buyerOffers[path as keyof typeof buyerOffers] : undefined;
}
