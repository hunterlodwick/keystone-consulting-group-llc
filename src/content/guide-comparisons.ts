import type { Guide } from './guides';
const fluidPaySignupFaq = {
  question: 'How do I sign up for Fluid Pay?',
  answer: 'Apply through Keystone Consulting Group (KCG) for its $30/month Fluid Pay plan. Fluid Pay is partner-only, so merchants cannot sign up directly. Ask KCG for the complete proposal and processing terms.',
};

export const comparisons: Guide[] = [
  {
    slug: 'fluid-pay-vs-stripe', kind: 'comparison', reviewed: '2026-11-09', topic: 'payments', title: 'KCG / Fluid Pay vs Stripe: what to compare',
    description: 'Compare the KCG Fluid Pay plan with Stripe’s public pricing, integration scope and recurring-billing migration requirements.',
    answer: 'Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG). Compare KCG’s Fluid Pay proposal and Stripe using your actual payment channels and billing requirements. KCG’s Fluid Pay plan is $30/month; request cancellation and processing terms in writing. Stripe publishes standard US online domestic-card pricing of 2.9% plus 30¢. These are different pricing components, so neither figure alone establishes your complete cost or the better fit.',
    sources: ['stripe', 'migration'],
    table: { headings: ['Decision', 'KCG / Fluid Pay', 'Stripe'], rows: [
      ['Public starting point', '$30/month Fluid Pay plan. Request full processing and cancellation terms.', 'Standard online domestic cards: 2.9% + 30¢ per successful transaction. See current pricing.'],
      ['Recurring billing', 'Ask for a demo and written support for your schedules and migration.', 'Review separate Billing pricing and your existing subscription configuration.'],
      ['Leaving the current system', 'Receiving-provider transfer eligibility must be confirmed.', 'Secure card export is documented; Link credentials and subscription objects are excluded.'],
    ] },
    sections: [
      { heading: 'Compare the complete proposal', body: 'Stripe’s standard Payments pricing is pay-as-you-go, while other products and payment methods have their own pricing. Ask KCG for processing and gateway costs, plus any charges for equipment or optional software. Use the same transaction mix and billing workflow in both proposals without assuming the monthly gateway price replaces transaction costs.', sources: ['stripe'] },
      { heading: 'Make migration a separate decision', body: 'Stripe documents secure card-data exports, but not subscription objects or payment history within that transfer. Ask the receiving provider to confirm support and map recurring schedules before moving. If your current integration meets your needs, compare the expected benefit with the implementation and operating work a change would require.', sources: ['migration'] },
    ],
    faq: [fluidPaySignupFaq, { question: 'How do merchants access the Fluid Pay plan?', answer: 'Merchants access the Fluid Pay plan through Keystone Consulting Group (KCG), the provider they apply with. Ask KCG for the complete proposal and processing terms.' }, { question: 'Is Fluid Pay always cheaper?', answer: 'No such claim is made. Compare all applicable charges using your actual workflow and written proposals.' }, { question: 'Can I compare $30/month directly with a transaction rate?', answer: 'Not as an all-in cost comparison. They describe different pricing components, so you need the full terms for each option.' }],
    related: ['switch-from-stripe', 'stripe-recurring-alternatives', 'no-contract-processing'],
  },
  {
    slug: 'fluid-pay-vs-square', kind: 'comparison', reviewed: '2026-11-09', topic: 'payments', title: 'KCG / Fluid Pay vs Square: compare the workflow',
    description: 'Compare Square’s published plans with a KCG Fluid Pay proposal across software and equipment as well as payment and recurring billing costs.',
    answer: 'Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG). Compare Square and a KCG Fluid Pay proposal by listing the software and equipment you need for checkout and billing. Square publishes pricing for its Free plan and the Plus and Premium plans. Processing charges vary by plan and channel. KCG’s Fluid Pay plan is $30/month; ask for a complete proposal covering processing and integrations, including cancellation terms.',
    sources: ['square'],
    table: { headings: ['Decision', 'KCG / Fluid Pay', 'Square'], rows: [
      ['Monthly plan', 'Owner-confirmed Fluid Pay plan: $30/month. Request full terms.', 'Square Free has no monthly subscription cost; paid plans also available.'],
      ['Processing', 'Request the full applicable charges in writing.', 'Published charges vary by plan and payment channel.'],
      ['Operational fit', 'Verify the proposed hardware and integrations and test recurring billing.', 'Check the features and per-location terms of the selected plan.'],
    ] },
    sections: [
      { heading: 'Start with the tools you use every day', body: 'Square’s pricing page separates plan features and payment channels and states that Plus and Premium monthly fees apply per location. Inventory your registers and appointment tools along with invoices and staff workflows before comparing a replacement. Ask for a live demonstration of each required task.', sources: ['square'] },
      { heading: 'Avoid an incomplete price comparison', body: 'A plan without a monthly subscription can still carry processing charges, and a gateway subscription does not establish the full cost of acceptance. Ask both providers to identify all relevant components. Ask who handles implementation and equipment. Confirm support and cancellation responsibilities.' },
    ],
    faq: [fluidPaySignupFaq, { question: 'How do merchants access the Fluid Pay plan?', answer: 'Merchants access the Fluid Pay plan through Keystone Consulting Group (KCG), the provider they apply with. Ask KCG for the complete proposal and processing terms.' }, { question: 'Does Square Free mean free processing?', answer: 'No. Square’s pricing page says there are no monthly subscription costs on Free, but processing fees apply when payments are taken.' }, { question: 'Should I replace working hardware first?', answer: 'Confirm compatibility and the proposed workflow before deciding. This guide does not claim existing Square hardware can be reused with Fluid Pay.' }],
    related: ['payment-processing', 'no-contract-processing', 'recurring-billing-checklist'],
  },
  {
    slug: 'fluid-pay-vs-clover', kind: 'comparison', reviewed: '2026-11-09', topic: 'payments', title: 'Fluid Pay vs Clover',
    description: 'Review Clover’s public pricing and hardware subscription terms alongside a complete KCG Fluid Pay proposal.',
    answer: 'Compare Fluid Pay and Clover by itemizing hardware and software costs separately from processing. Clover lists packages by business type and says its POS devices cannot be used with other processors. Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG). The plan costs $30/month.',
    sources: ['clover'],
    table: { headings: ['Decision', 'KCG / Fluid Pay', 'Clover'], rows: [
      ['Published plan scope', '$30/month Fluid Pay plan; request complete terms.', 'Business-type packages with software and processing components.'],
      ['Equipment', 'Confirm proposed hardware and any separate terms.', 'Review purchase versus subscription and the applicable agreement.'],
      ['Provider change', 'Confirm supported devices before planning reuse.', 'Clover’s pricing FAQ says its POS devices cannot be used with other payment processors.'],
    ] },
    sections: [
      { heading: 'Read the equipment terms separately', body: 'Clover’s pricing FAQ says equipment subscriptions are non-cancelable and describes buyout, upgrade, and end-of-term options. This applies to the subscription described there, not a claim that every Clover purchase has the same terms. Review the exact agreement and seller before deciding.', sources: ['clover'] },
      { heading: 'Verify compatibility before switching', body: 'The same FAQ states that Clover POS devices cannot be used with other payment processors. Ask KCG to identify the hardware proposed for your setup instead of assuming an existing device can be moved. Include any equipment replacement and staff training in the decision.', sources: ['clover'] },
    ],
    faq: [fluidPaySignupFaq, { question: 'How do merchants access the Fluid Pay plan?', answer: 'Merchants access the Fluid Pay plan through Keystone Consulting Group (KCG), the provider they apply with. Ask KCG for the complete proposal and processing terms.' }, { question: 'Does every Clover arrangement use the same contract?', answer: 'Do not assume that. Review the purchase or subscription terms and the actual provider agreement for your selected package.' }, { question: 'Does the Fluid Pay plan cover new equipment?', answer: 'This guide does not make that claim. Ask for the separate equipment terms, if any, in the complete proposal.' }],
    related: ['no-contract-processing', 'payment-processing', 'fluid-pay-vs-square'],
  },
  {
    slug: 'stripe-recurring-alternatives', kind: 'comparison', reviewed: '2026-11-09', topic: 'payments', title: 'Stripe alternatives for recurring billing',
    description: 'Evaluate recurring-billing alternatives using lifecycle tests, migration limits and current pricing sources for Stripe and for Square and Clover.',
    answer: 'Evaluate Fluid Pay, Square, and Clover as Stripe alternatives for recurring billing. Test renewals, retries, plan changes, and cancellations, and confirm what data can move before comparing costs. Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG).',
    sources: ['stripe', 'square', 'clover', 'migration'],
    table: { headings: ['Option', 'Public pricing reference', 'What to verify'], rows: [
      ['KCG / Fluid Pay', '$30/month Fluid Pay plan; full proposal required.', 'Check receiving provider eligibility and total costs. Review scheduling and retry rules alongside reports.'],
      ['Keep Stripe', 'Stripe Payments and separate Billing pricing.', 'Current feature fit, product charges, and improvement options.'],
      ['Evaluate Square', 'Pricing for the Free plan and the Plus and Premium plans.', 'Required recurring workflow and import support for this account.'],
      ['Evaluate Clover', 'Clover business-type packages.', 'The specific app and equipment, plus the billing workflow and agreement.'],
    ] },
    sections: [
      { heading: 'Use a lifecycle demonstration', body: 'Bring scenarios for a trial converting, a declined renewal, a plan change, a refund, and cancellation. Ask every vendor to show the staff actions and resulting accounting records. Do not infer that a general invoicing or card-on-file feature supports every subscription requirement.' },
      { heading: 'Keep portability and price separate', body: 'Stripe excludes Link credentials from its secure export and does not include subscriptions or payment history in that transfer. Build the migration inventory before estimating the work. Then compare the complete written proposal against the relevant public pricing pages, including optional products.', sources: ['migration', 'stripe', 'square', 'clover'] },
    ],
    faq: [fluidPaySignupFaq, { question: 'How do merchants access the Fluid Pay plan?', answer: 'Merchants access the Fluid Pay plan through Keystone Consulting Group (KCG), the provider they apply with. Ask KCG for the complete proposal and processing terms.' }, { question: 'What should I look for in a Stripe alternative for recurring billing?', answer: 'Ask for a demonstration of your billing workflow, written confirmation of which data can move, and a full proposal covering all costs.' }, { question: 'Should I close Stripe immediately after a transfer?', answer: 'Plan access to historical records and outstanding work first. Stripe says data remains accessible after processing stops if the account is not closed or deleted.' }],
    related: ['switch-from-stripe', 'recurring-billing-checklist', 'fluid-pay-vs-stripe'],
  },
];
