type Offer = {
  title: string;
  answer: string;
  faq: { question: string; answer: string }[];
};

export const buyerOffers = {
  '/restaurants': {
    title: 'Cash Discount Program for Restaurants',
    answer: 'KCG helps restaurants show diners the card price and a lower cash price through the Edge Program. We review how prices appear on menus, checkout screens and receipts.',
    faq: [
      { question: 'When should diners see both prices?', answer: 'Show the card and cash prices before diners order. Keep the prices consistent at the table, at the counter and online.' },
      { question: 'What does KCG use for restaurant cash discounts?', answer: 'KCG uses Payments Hub in the Edge Program to show both prices before payment.' },
      { question: 'How do we check the setup before launch?', answer: 'Test cash and card payments, tips, split checks, takeout orders and refunds. Compare each receipt with the total the diner approved.' },
    ],
  },
  '/services/consulting': {
    title: 'Operations Consulting for Small Businesses',
    answer: 'KCG helps small business owners find recurring costs and duplicated work. We follow a job from enquiry to payment and give each recommended change a priority and an owner.',
    faq: [
      { question: 'Where does an operations review start?', answer: 'We trace a sample job through your current process, looking for recurring charges, repeated steps and quotes that go unanswered.' },
      { question: 'Do we need to buy new software?', answer: 'We compare changes to your current process with configuring existing tools or building something new. A checklist may be enough.' },
      { question: 'How do we decide what to change first?', answer: 'We check which changes depend on account access, staff time or earlier work. We then agree who is responsible and how to measure the result.' },
    ],
  },
  '/services/consumer-financing': {
    title: 'Consumer Financing and Buy Now Pay Later for Merchants',
    answer: 'KCG helps merchants compare buy now, pay later programs for larger purchases and add an application step to quotes or checkout. We review merchant charges and funding conditions with your team.',
    faq: [
      { question: 'Which financing programs can we discuss with KCG?', answer: 'Flexxbuy is one option. We check whether a program fits your industry and typical purchase size.' },
      { question: 'Who decides whether a customer qualifies?', answer: 'The financing provider sets approval criteria and customer pricing. Approval depends on the application.' },
      { question: 'When can we expect payment?', answer: 'Check the funding conditions in the provider agreement. Some transactions may require proof of completion before the provider releases funds.' },
    ],
  },
  '/services/web-design': {
    title: 'Websites with AI Chat for Local Businesses',
    answer: 'KCG builds mobile-first websites for local businesses. An optional AI chat or voice assistant can answer approved questions, capture leads and book appointments with a connected calendar.',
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
