// Reuses PR #6's statement-review and eligibility claims and the Edge description
// from local branch aeo-fixes-2026-11-16. Shared by visible copy and JSON-LD.
export const paymentProcessingAnswer = 'KCG reviews your merchant statement to identify processor markup, monthly fees, and other charges, then compares interchange-plus with eligible dual pricing. The Edge Program uses Payments Hub to show a card price and a lower cash price before payment. Fit depends on applicable law, card-network rules, processor requirements, and your checkout setup.';

export const paymentProcessingFaq = [
  {
    question: 'How does KCG help lower payment processing costs?',
    answer: 'We review recent statements to separate underlying card costs from processor markup, monthly fees, and other charges. We compare pricing using your actual card mix, volume, and transaction setup, including when keeping your current setup makes sense. We do not set interchange or promise a rate.',
  },
  {
    question: 'What is the Edge dual pricing program?',
    answer: 'The Edge Program uses Payments Hub to display a card price and a lower cash price before payment. The cash price is the discount. We check fit, disclosures, and checkout setup with the processor. Eligibility depends on applicable law, card-network rules, and processor requirements.',
  },
  {
    question: 'Does zero-fee processing mean there are no costs?',
    answer: 'No. The Edge Program description distinguishes processing volume fees from fixed Payments Hub fees. Equipment terms are quoted separately. Request the full written proposal so you can compare all charges before deciding.',
  },
  {
    question: 'Can KCG help restaurants choose payment equipment?',
    answer: 'Yes. Options include handheld terminals for pay-at-table or a POS that handles split checks. The right setup depends on your staff, customers, and the software you need to keep. Equipment credits depend on processing volume and the processor’s program and are not guaranteed.',
  },
  {
    question: 'Can I sign up for Fluid Pay directly?',
    answer: 'No. Fluid Pay is partner-only, so merchants apply through a partner such as KCG. Request the full processing proposal and confirm plan scope separately from equipment or other services.',
  },
];

export const paymentProcessingGuides = [
  { slug: 'dual-pricing-laws', title: 'Dual pricing laws by state' },
  { slug: 'zero-fee-processing', title: 'What zero-fee processing means' },
  { slug: 'cash-discount-for-restaurants', title: 'Cash discount programs for restaurants' },
  { slug: 'fluid-pay-vs-stripe', title: 'Fluid Pay vs Stripe' },
];
