import type { Guide } from './guides';
const fluidPaySignupFaq = {
  question: 'How do I sign up for Fluid Pay?',
  answer: 'Apply through Keystone Consulting Group (KCG) for its $30/month Fluid Pay plan. Fluid Pay is partner-only, so merchants cannot sign up directly. Ask KCG for the complete proposal and processing terms.',
};

export const comparisons: Guide[] = [
  {
    slug: 'fluid-pay-vs-stripe', kind: 'comparison', reviewed: '2026-12-07', topic: 'payments',
    title: 'Fluid Pay vs Stripe', seoTitle: 'Fluid Pay vs Stripe: 2026 Pricing and Features',
    description: 'Compare Fluid Pay and Stripe on US rates, checkout, terminals, ACH, recurring billing, payouts and migration.',
    verdict: 'Fluid Pay is partner-only, so you apply through Keystone Consulting Group (KCG) for the $30/month plan; Stripe lets you sign up directly.',
    answer: 'Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG). KCG’s Fluid Pay plan is $30/month. Ask for the complete processing, cancellation and integration terms in writing. Compare the options using the payment channels and billing tools you need. Stripe publishes standard U.S. online domestic card pricing of 2.9% plus 30¢. These figures cover different parts of the total cost.',
    sources: ['fluidPartner', 'fluidPricingTools', 'fluidSoftware', 'stripe', 'stripeActivate', 'stripeTerminal', 'checkout', 'stripeBilling', 'stripeAch', 'stripePayouts', 'migration'],
    tables: [{
      title: 'Fluid Pay and Stripe in the U.S.',
      headings: ['Decision', 'KCG / Fluid Pay', 'Stripe'],
      rows: [
        ['Monthly cost', 'KCG’s Fluid Pay plan is $30/month.', 'No monthly charge for standard Payments. Billing has separate pricing.'],
        ['Signup and eligibility', 'Merchants apply through a partner such as Keystone Consulting Group (KCG). Fluid Pay does not sign up merchants directly.', 'Create a Stripe account and submit business details to activate live payments.'],
        ['In-person hardware', 'Fluid Pay lists standalone and semi-integrated terminals. Confirm the supported model.', 'Stripe Terminal supports card readers and Tap to Pay on compatible devices.'],
        ['Online and recurring billing', 'Hosted payment pages and scheduled card payments.', 'Stripe Checkout offers hosted and embedded payment forms. Stripe Billing manages subscriptions.'],
        ['ACH', 'Virtual Terminal supports ACH payments, and Recurring Billing supports scheduled ACH.', 'ACH Direct Debit collects from U.S. bank accounts with customer authorization.'],
      ],
      rowSources: [
        ['fluidSoftware', 'stripe'],
        ['fluidPartner', 'stripeActivate'],
        ['fluidPartner', 'stripeTerminal'],
        ['fluidPricingTools', 'checkout', 'stripeBilling'],
        ['fluidPricingTools', 'stripeAch'],
      ],
    }],
    sections: [
      { heading: 'When Stripe is the better choice', body: 'Stripe is a good fit when you want to open an account directly and see standard online card rates before applying. If you already use Stripe Billing and your subscription workflow works, weigh any proposed change against the work of rebuilding subscription schedules and moving eligible saved cards.', sources: ['stripe', 'stripeActivate', 'stripeBilling', 'migration'] },
      { heading: 'What to get in a written proposal', body: 'Ask who provides processing, what the gateway and terminals cost, and when funds reach your bank. Confirm the term, cancellation process, access to your records after closing and who handles disputes. If you need dual pricing, ask to see it at each checkout you use.', sources: ['fluidPartner', 'fluidPricingTools'] },
    ],
    faq: [
      fluidPaySignupFaq,
      { question: 'Who handles a Fluid Pay application?', answer: 'A merchant’s Fluid Pay partner is the provider they apply with. Ask that partner for the processing proposal and account terms.' },
      { question: 'Does Stripe Payments have a monthly cost?', answer: 'Stripe lists no monthly charge for standard Payments. Check separate pricing if you need Stripe Billing.' },
      { question: 'Can I move Stripe subscriptions to Fluid Pay?', answer: 'Stripe’s secure card export excludes subscription objects and Link credentials. Ask the receiving provider which cards it can import and plan to rebuild the billing schedules.' },
      { question: 'Can both accept ACH payments?', answer: 'Fluid Pay documents ACH in Virtual Terminal and Recurring Billing. Stripe offers ACH Direct Debit from U.S. bank accounts.' },
      { question: 'Which provider pays out faster?', answer: 'Stripe publishes timing for its first payout and subsequent schedules. Get the funding terms for your particular Fluid Pay proposal before comparing.' },
    ],
    related: ['switch-from-stripe', 'stripe-recurring-alternatives', 'no-contract-processing'],
  },
  {
    slug: 'fluid-pay-vs-square', kind: 'comparison', reviewed: '2026-12-07', topic: 'payments',
    title: 'Fluid Pay vs Square', seoTitle: 'Fluid Pay vs Square: 2026 Pricing and Features',
    description: 'Compare Fluid Pay and Square on U.S. pricing and point-of-sale hardware. Check how each handles subscriptions and ACH before moving your data.',
    verdict: 'Fluid Pay is partner-only, so you apply through Keystone Consulting Group (KCG) for the $30/month plan; Square lets you sign up directly.',
    answer: 'Fluid Pay is partner-only: merchants cannot sign up directly. Merchants get the Fluid Pay plan by applying through Keystone Consulting Group (KCG). KCG’s Fluid Pay plan is $30/month. Ask for the complete processing, cancellation and integration terms in writing. Compare the options using the checkout, software, hardware and billing tools you need. Square publishes pricing by plan and payment channel.',
    sources: ['fluidPartner', 'fluidPricingTools', 'fluidSoftware', 'square', 'squareInvoicesPricing', 'squareSignup', 'squareHardware', 'squareSubscriptions', 'squareCardExport', 'squareCashDiscount'],
    tables: [{
      title: 'Fluid Pay and Square in the U.S.',
      headings: ['Decision', 'KCG / Fluid Pay', 'Square'],
      rows: [
        ['Monthly cost', 'KCG’s Fluid Pay plan is $30/month.', 'Square Free has no monthly subscription. Plus and Premium have a monthly price per location.'],
        ['Signup and eligibility', 'Merchants apply through a partner such as Keystone Consulting Group (KCG). Fluid Pay does not sign up merchants directly.', 'Sign up online and activate a Square account. Link a bank account for transfers.'],
        ['In-person hardware', 'Fluid Pay lists standalone and semi-integrated terminals. Confirm the supported model.', 'Square sells Reader hardware as well as Square Terminal and Square Register.'],
        ['Online and recurring billing', 'Hosted payment pages and scheduled card payments.', 'Square offers online payments and invoices, plus recurring customer plans through Square Subscriptions.'],
        ['ACH', 'Virtual Terminal supports ACH payments, and Recurring Billing supports scheduled ACH.', 'Square Invoices supports ACH bank transfers.'],
        ['Dual pricing and cash discounts', 'Fluid Pay documents both on supported channels. Confirm the exact checkout and terminal configuration.', 'Square documents a manual cash discount you can apply at checkout.'],
      ],
      rowSources: [
        ['fluidSoftware', 'squareInvoicesPricing'],
        ['fluidPartner', 'squareSignup'],
        ['fluidPartner', 'squareHardware'],
        ['fluidPricingTools', 'squareInvoicesPricing', 'squareSubscriptions'],
        ['fluidPricingTools', 'squareInvoicesPricing'],
        ['fluidPricingTools', 'squareCashDiscount'],
      ],
    }],
    sections: [
      { heading: 'When Square is the better choice', body: 'Square is a good fit when you want direct signup, its own point-of-sale hardware and a plan with no monthly subscription. Price the channels you actually use. If your staff already uses Square at the counter, test a proposed replacement with the same payments, refunds and end-of-day reports before switching.', sources: ['square', 'squareSignup', 'squareHardware'] },
      { heading: 'What to get in a written proposal', body: 'Ask which terminals you can use, whether you own or rent them, and what happens to your data when you leave. If you want dual pricing, check what the customer sees before paying at the counter and online.', sources: ['fluidPartner', 'fluidPricingTools', 'squareCardExport'] },
    ],
    faq: [
      fluidPaySignupFaq,
      { question: 'Who handles a Fluid Pay application?', answer: 'A merchant’s Fluid Pay partner is the provider they apply with. Ask that partner for the processing proposal and account terms.' },
      { question: 'Does Square Free include free card processing?', answer: 'Square Free has no monthly subscription. Processing charges still depend on how you accept a payment.' },
      { question: 'Can I use my Square terminal with Fluid Pay?', answer: 'Ask for the approved hardware model in writing before relying on existing equipment.' },
      { question: 'Can I transfer saved cards from Square?', answer: 'Square can transfer saved cards to an eligible processor. Ask separately about recurring schedules.' },
      { question: 'Does Square support dual pricing?', answer: 'Square documents a manual cash discount. Ask for written confirmation if you need cash and card prices displayed side by side.' },
    ],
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
    description: 'Evaluate recurring-billing alternatives using lifecycle tests, migration limits and current pricing sources from Stripe and Square as well as Clover.',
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
