import type { Guide } from './guides';

export const restaurantGuide: Guide = {
  slug: 'cash-discount-for-restaurants', kind: 'question', topic: 'payments', reviewed: '2026-12-07', legal: true,
  title: 'How does a cash discount program work for a restaurant?',
  description: 'See how a restaurant can show cash and card prices on menus, signs, checkout screens and receipts. Review tips, split checks, takeout orders and refunds.',
  verdict: 'With a restaurant cash discount, diners see the card price before ordering and pay a lower price if they choose cash.',
  answer: 'Keystone Consulting Group uses Payments Hub in the Edge Program to show a card price and a lower cash price before payment. Ask us to review what diners see at each step, from the menu to the terminal and the final receipt.',
  sources: ['restaurantCT', 'restaurantNY', 'restaurantVisa'],
  tables: [{
    title: 'At a glance: restaurant cash and card prices',
    headings: ['Where it appears', 'What the customer sees', 'What to check'],
    rows: [
      ['Menu', 'The card price and the cash price.', 'Match the menu at the table, at the counter and online.'],
      ['Door and counter', 'A sign explaining the two prices.', 'Put the sign where people can read it before ordering. Show the actual prices on the menu.'],
      ['Checkout screen', 'The total for the selected payment method.', 'For a $50 card total, check that the screen shows $50 for card and the lower posted price for cash.'],
      ['Receipt', 'The price applied to the payment.', 'Compare the receipt with the total the diner approved.'],
    ],
    rowSources: [['restaurantNY', 'restaurantCT', 'restaurantVisa'], ['restaurantNY', 'restaurantCT'], ['restaurantCT'], ['restaurantNY']],
  }],
  sections: [
    { heading: 'Sample sign and receipt wording', body: 'Show the prices where the customer orders. Use the receipt label that matches the price applied.', bullets: ['Door or counter sign: “Cash price and card price are shown on the menu.”', 'Receipt line: “Cash price” or “Card price,” followed by the amount paid.'] },
    { heading: 'Tips and split checks', body: 'Run a test where one guest pays cash and another pays by card. Check the total and tip prompt on each payment, then compare each receipt with the amount approved.' },
    { heading: 'Takeout and online ordering', body: 'Check the counter, phone orders and online ordering separately. Review the price the customer sees before ordering and before paying. Ask your provider which channels can show both prices.' },
    { heading: 'Voids and refunds', body: 'Test a void, a full refund and a partial refund. Have a staff member use the original receipt to check what was paid and what was returned.' },
    { heading: 'What the Edge Program sets up', body: 'The Edge Program uses Payments Hub to show the two prices before payment. Keystone Consulting Group checks fit, disclosures and checkout setup with the processor. Bring the menus, signs and receipt samples you plan to use.' },
  ],
  faq: [
    { question: 'What should staff say when a customer asks about the two prices?', answer: 'Point out the cash price and card price on the menu and confirm which total will apply before taking payment.' },
    { question: 'Can we use the same setup for takeout and dine-in?', answer: 'Test both. Ask your provider to demonstrate the prices and receipts for each ordering channel.' },
  ],
  related: ['dual-pricing-laws', 'california-dual-pricing', 'connecticut-dual-pricing', 'surcharge-vs-cash-discount'],
  relatedLabels: { 'surcharge-vs-cash-discount': 'Compare ways to price card and cash payments' },
  links: [
    { href: '/restaurants', label: 'KCG’s cash discount program for restaurants' },
    { href: '/services/payment-processing', label: 'Payment processing and the Edge Program' },
  ],
};

export const processingCostsGuide: Guide = {
  slug: 'stop-paying-credit-card-processing-fees', kind: 'question', topic: 'payments', reviewed: '2026-12-07', legal: true,
  title: 'How to stop paying credit card processing fees (2026)',
  seoTitle: 'Stop Paying Credit Card Processing Fees (2026)',
  description: 'Compare dual pricing, credit card surcharges, ACH, interchange-plus and statement review. See who each option suits and which rules to check before a switch.',
  verdict: 'Start with dual pricing or a cash discount if you want to avoid credit card processing fees on sales where customers choose to pay cash.',
  answer: 'Keystone Consulting Group reviews merchant statements and compares payment options for small businesses. Start by checking which customers can pay another way, what your current agreement costs, and which state, card network and processor rules apply where you accept payments.',
  sources: ['ct', 'visa', 'mastercardMerchant', 'ach', 'adyen'],
  tables: [{
    title: 'At a glance: ways to reduce card processing costs',
    headings: ['Strategy', 'How it works', 'Who it suits', 'Limits and rules to check'],
    rows: [
      ['Dual pricing', 'Post a card price and a lower cash price so customers can choose before paying.', 'Merchants that accept cash and can show both prices clearly.', 'Check state rules and have the processor review each checkout.'],
      ['Surcharge', 'Add a charge to eligible credit card payments where permitted.', 'Merchants able to disclose the charge and distinguish eligible cards.', 'Check state law, notice and disclosure rules. Visa limits US credit surcharges to the lower of the applicable merchant discount rate or 3%. Visa and Mastercard exclude debit and prepaid cards.'],
      ['ACH', 'Move a payment between bank accounts through the ACH Network.', 'Businesses whose customers can pay invoices or recurring bills by bank transfer.', 'Confirm authorization, timing, returns and ACH pricing with the provider.'],
      ['Interchange-plus', 'The processor passes through interchange and adds its own markup. Network costs can also apply.', 'Merchants who want to see the markup separately from underlying card costs.', 'Compare total cost using your actual card mix. Card processing costs still apply.'],
      ['Statement review', 'Read the charges on a recent statement and compare them with the agreement and a written quote.', 'Owners who want a baseline before changing how they accept payments.', 'Include recurring, gateway and equipment costs when comparing.'],
    ],
    rowSources: [['ct', 'nyGuide'], ['visa', 'mastercardMerchant', 'ct'], ['ach'], ['adyen'], ['adyen', 'visa']],
  }],
  sections: [
    { heading: 'Check the states where you take payments', body: 'Read the state guides below and take your proposed prices and checkout screens to your acquirer. Ask about counter payments first. Review online and phone payments separately.' },
    { heading: 'Start with the statement you have', body: 'Use the free statement audit below to compare what you pay today with your options. Bring a recent merchant statement and tell us how customers pay.' },
  ],
  faq: [
    { question: 'Does dual pricing eliminate every payment cost?', answer: 'Cash sales avoid card processing costs for those sales. Review the complete agreement for the cost of accepting cards and keeping the checkout running.' },
    { question: 'Is ACH a card payment?', answer: 'ACH moves money between bank accounts through the ACH Network. Check authorization and timing with your provider.' },
  ],
  related: ['dual-pricing-laws', 'california-dual-pricing', 'connecticut-dual-pricing', 'new-york-dual-pricing', 'surcharge-notice', 'surcharge-vs-cash-discount', 'zero-fee-processing'],
  links: [
    { href: '/services/payment-processing', label: 'Payment processing services' },
    { href: '/pricing', label: 'Fluid Pay plan price and other costs to check' },
    { href: '#guide-contact', label: 'Request a free statement audit' },
  ],
};
