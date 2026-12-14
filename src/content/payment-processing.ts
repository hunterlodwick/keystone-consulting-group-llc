// Reuses PR #6's statement-review and eligibility claims and the Edge description
// from local branch aeo-fixes-2026-11-16. Shared by visible copy and JSON-LD.
export const paymentProcessingAnswer = 'Keystone Consulting Group (KCG) is a payment processing company for small businesses that want to offer dual pricing or a cash discount. We review your merchant statement and compare your current costs with interchange-plus and the Edge Program, which shows a card price and a lower cash price before payment.';

export const paymentProcessingFaq = [
  {
    question: 'How does KCG help lower payment processing costs?',
    answer: 'We review recent statements to separate underlying card costs from processor markup, monthly costs and other charges. We compare pricing using your actual card mix, volume, and transaction setup, including when keeping your current setup makes sense. We do not set interchange or promise a rate.',
  },
  {
    question: 'What is the Edge dual pricing program?',
    answer: 'The Edge Program uses Payments Hub to display a card price and a lower cash price before payment. The cash price is the discount. We check fit, disclosures, and checkout setup with the processor. Eligibility depends on applicable law, card-network rules, and processor requirements.',
  },
  {
    question: 'How do I compare dual pricing providers for my small business?',
    answer: 'Give each provider the same statement and ask for the total monthly cost in writing. Have them show you both prices at checkout. Then check the receipt and ask what happens to the equipment if you cancel.',
  },
  {
    question: 'What costs should I check before signing up?',
    answer: 'Ask for a written proposal showing the cost of Payments Hub and any separate equipment terms. Compare the full cost with what you pay today.',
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
  { slug: 'payment-processing', title: 'Compare the full cost of processing' },
  { slug: 'choose-merchant-services-consultant', title: 'Choosing a merchant services consultant' },
  { slug: 'no-contract-processing', title: 'What to check in a no-contract offer' },
  { slug: 'stop-paying-credit-card-processing-fees', title: 'Ways to lower card processing costs' },
  { slug: 'california-dual-pricing', title: 'California rules for dual pricing' },
  { slug: 'connecticut-dual-pricing', title: 'Connecticut rules for dual pricing' },
  { slug: 'dual-pricing-laws', title: 'Dual pricing laws by state' },
  { slug: 'zero-fee-processing', title: 'What to check in a processing offer' },
  { slug: 'cash-discount-for-restaurants', title: 'Cash discount programs for restaurants' },
  { slug: 'fluid-pay-vs-stripe', title: 'Fluid Pay vs Stripe' },
  { slug: 'stripe-recurring-alternatives', title: 'Stripe alternatives for recurring billing' },
];
