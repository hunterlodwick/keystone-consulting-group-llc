export const sources = {
  restaurantCT: { label: 'Connecticut DCP: cash and card pricing', url: 'https://portal.ct.gov/dcp/legal/credit-card-surcharge', note: 'Discusses posted cash and card prices and advance disclosure.' },
  restaurantNY: { label: 'New York Governor: posted cash and card prices', url: 'https://www.governor.ny.gov/news/governor-hochul-announces-new-law-clarify-disclosure-credit-card-surcharges-goes-effect-sunday', note: 'Discusses side-by-side pricing and price displays.' },
  restaurantVisa: { label: 'Visa: merchant pricing rules', url: 'https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf', note: 'Explains cash discounts and how to present them.' },
  ach: { label: 'Nacha: the ACH Network', url: 'https://www.nacha.org/content/ach-network', note: 'Bank payments, direct deposits and direct payments.' },
  adyen: { label: 'Adyen: payment pricing', url: 'https://www.adyen.com/pricing', note: 'Interchange, scheme costs and processor pricing.' },
  squareInvoicesPricing: { label: 'Square: invoice pricing and plans', url: 'https://squareup.com/us/en/invoices/pricing', note: 'Published plan costs and ACH payments through Square Invoices.' },
  court: { label: 'Ninth Circuit: Italian Colors v. Becerra', url: 'https://cdn.ca9.uscourts.gov/datastore/opinions/2018/01/03/15-15873.pdf', note: 'Opinion quoting the California statute and addressing its application to the plaintiffs.' },
  "visa": {
    "label": "Visa: US merchant surcharge Q&A",
    "url": "https://usa.visa.com/dam/VCOM/global/support-legal/documents/merchant-surcharging-qa-for-web.pdf",
    "note": "Credit only; lower of MDR or 3%; 30 days acquirer notice; disclosures; cash discount display."
  },
  "mastercard": {
    "label": "Mastercard: merchant surcharge rules",
    "url": "https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules.html",
    "note": "Credit only; cost-based cap up to 4%; disclosures and notice."
  },
  "mastercardNotice": {
    "label": "Mastercard: current registration notice",
    "url": "https://www.mastercard.com/us/en/business/support/merchant-surcharge-rules/form.html",
    "note": "Web registration temporarily not required; conflicts with older summary, confirm acquirer process."
  },
  "settlement": {
    "label": "Reuters: Visa, Mastercard urge approval of $38 billion swipe fee settlement (Nov 16, 2026)",
    "url": "https://www.reuters.com/legal/litigation/visa-mastercard-urge-approval-38-billion-swipe-fee-settlement-2026-11-16/",
    "note": "Preliminary approval June 9, 2026; final approval pending as of Dec 7, 2026."
  },
  "ca": {
    "label": "California DOJ: SB 478 FAQ",
    "url": "https://oag.ca.gov/hiddenfees",
    "note": "July 1 2024; mandatory all-in price, optional card fee exception, credit-only mandatory; SB1524 food exceptions."
  },
  "caCivil": {
    "label": "California Civil Code §1748.1",
    "url": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1748.1",
    "note": "Credit-card surcharge prohibition; cash, check or non-credit discount allowed if offered to all prospective buyers."
  },
  "caSurcharge": {
    "label": "California DOJ: credit card surcharges",
    "url": "https://oag.ca.gov/consumers/general/credit-card-surcharges",
    "note": "Italian Colors v. Becerra (9th Cir. 2018); AG applies it to similarly situated merchants; no hiding price differences."
  },
  "ct": {
    "label": "Connecticut DCP: surcharges",
    "url": "https://portal.ct.gov/dcp/legal/credit-card-surcharge",
    "note": "Prohibition, genuine discounts and dual posted prices; government exceptions."
  },
  "ctLaw": {
    "label": "Connecticut General Statutes §42-133ff",
    "url": "https://www.cga.ct.gov/current/pub/chap_739.htm#sec_42-133ff",
    "note": "Statutory source linked by DCP."
  },
  "ctTotalPrice": {
    "label": "Connecticut OLR summary of Public Act 25-44 (total price disclosure)",
    "url": "https://www.cga.ct.gov/2025/sum/pdf/2025SUM00044-R02SB-00003-SUM.pdf",
    "note": "Section 1, effective July 1, 2026; excludes prohibited payment-method surcharges."
  },
  "ma": {
    "label": "Massachusetts General Laws 140D §28A",
    "url": "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter140D/Section28A",
    "note": "Surcharge prohibition; clearly disclosed discount offered to all prospective buyers."
  },
  "maFees": {
    "label": "Massachusetts AG: 940 CMR 38.00 unfair and deceptive fees",
    "url": "https://www.mass.gov/regulations/940-CMR-3800-unfair-and-deceptive-fees",
    "note": "Total price disclosure; effective September 2, 2025."
  },
  "me": {
    "label": "Maine Title 9-A §8-509",
    "url": "https://legislature.maine.gov/statutes/9-a/title9-Asec8-509.html",
    "note": "Credit/debit surcharge prohibition; discount exclusion; government exception."
  },
  "coLaw": {
    "label": "Colorado Revised Statutes §5-2-212 (2026 edition, Title 5)",
    "url": "https://olls.info/crs/crs2026-title-05.pdf",
    "note": "Official C.R.S. download linked by the Colorado General Assembly. 2% or merchant discount fee; signage; receipt line; debit/gift exclusion; (2) cash discount not a finance charge."
  },
  "co": {
    "label": "Colorado SB21-091: bill page and signed act",
    "url": "https://leg.colorado.gov/bills/sb21-091",
    "note": "Amended 5-2-212(1), added (3) and (4); effective July 1, 2022."
  },
  "coTotalPrice": {
    "label": "Colorado HB25-1090: Protections Against Deceptive Pricing Practices",
    "url": "https://leg.colorado.gov/bills/hb25-1090",
    "note": "Effective January 1, 2026; C.R.S. §6-1-737; total price disclosure; does not name card payments."
  },
  "ny": {
    "label": "New York General Business Law §518",
    "url": "https://www.nysenate.gov/legislation/laws/GBS/518",
    "note": "Full credit price posted; acceptance-cost limit; two prices permitted."
  },
  "nyGuide": {
    "label": "New York Governor: credit card surcharge law and Department of State examples",
    "url": "https://www.governor.ny.gov/news/governor-hochul-announces-new-law-clarify-disclosure-credit-card-surcharges-goes-effect-sunday",
    "note": "February 11 2024 effective date; percentage-only sign insufficient."
  },
  "njLaw": {
    "label": "New Jersey P.L. 2023, c.146 (N.J.S.A. 56:8-156.1 and -156.2)",
    "url": "https://pub.njleg.state.nj.us/Bills/2022/PL23/146_.HTM",
    "note": "Credit-card surcharge capped at actual processing cost; disclosure locations; approved August 18, 2023."
  },
  "nj": {
    "label": "New Jersey Consumer Affairs: surcharge FAQ",
    "url": "https://www.njconsumeraffairs.gov/News/Consumer%20Briefs/credit-card-surcharges-faq.pdf",
    "note": "Actual cost cap; restaurant menus, entry/POS, online and telephone disclosure."
  },
  "stripe": {
    "label": "Stripe US public pricing",
    "url": "https://stripe.com/pricing",
    "note": "Standard domestic online cards 2.9% + 30¢; other products separately priced."
  },
  "square": {
    "label": "Square US public pricing",
    "url": "https://squareup.com/us/en/pricing",
    "note": "Free/Plus/Premium plans; Free no monthly subscription, processing applies; channel differences."
  },
  "clover": {
    "label": "Clover public pricing",
    "url": "https://www.clover.com/pricing",
    "note": "Industry packages; software plus processing; hardware subscription terms distinct."
  },
  "migration": {
    "label": "Stripe payment data export",
    "url": "https://docs.stripe.com/get-started/data-migrations/pan-export",
    "note": "Secure provider transfer; Link excluded; subscription/history objects not in export."
  },
  "checkout": {
    "label": "Stripe Checkout documentation",
    "url": "https://docs.stripe.com/payments/checkout",
    "note": "Embedded and hosted checkout; integration distinction."
  },
  "funding": {
    "label": "Stripe next-day settlement documentation",
    "url": "https://docs.stripe.com/payouts/next-day-settlement",
    "note": "Business-day settlement versus payout/bank timing. Used for definitions, not KCG eligibility."
  },
  "flexxbuy": {
    "label": "Flexxbuy official website",
    "url": "https://www.flexxbuy.com/",
    "note": "Customer financing; multi-lender platform; not every business qualifies for every program. User spelling Flexxbuy retained."
  },
  "local": {
    "label": "Google: local ranking",
    "url": "https://support.google.com/business/answer/7091?hl=en",
    "note": "Relevance, distance, prominence; no paying for improved organic local rank."
  },
  "profile": {
    "label": "Google: represent your business",
    "url": "https://support.google.com/business/answer/3038177",
    "note": "Actual locations, service-area rules, no unstaffed virtual offices."
  },
  "reviews": {
    "label": "Google Maps contribution policy",
    "url": "https://support.google.com/contributionpolicy/answer/7400114",
    "note": "Genuine reviews; no incentives or selective positive solicitation."
  },
  "googleAI": {
    "label": "Google Search: AI features",
    "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
    "note": "Standard SEO, index and snippet eligibility, Search Console inclusion, and no special AI schema or files."
  },
  "faq": {
    "label": "Google: removal of FAQ rich results",
    "url": "https://developers.google.com/search/updates#removing-faq-rich-result",
    "note": "Google Search no longer shows FAQ rich results."
  },
  "bots": {
    "label": "OpenAI crawlers",
    "url": "https://developers.openai.com/api/docs/bots",
    "note": "OAI-SearchBot search; GPTBot model training; independent controls."
  },
  "chatgpt": {
    "label": "OpenAI: ChatGPT search",
    "url": "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt",
    "note": "Search placement is not guaranteed."
  },
  "nist": {
    "label": "NIST AI Risk Management Framework",
    "url": "https://www.nist.gov/itl/ai-risk-management-framework",
    "note": "Voluntary framework for evaluating and managing AI risks; not evidence of KCG performance."
  },
  "amex": {
    "label": "American Express: US merchant regulations",
    "url": "https://www.americanexpress.com/us/merchant/merchant-regulations.html",
    "note": "Official acceptance terms and merchant rules entry point."
  },
  "discover": {
    "label": "Discover Global Network: merchant requirements",
    "url": "https://www.discoverglobalnetwork.com/solutions/pci-compliance/merchant-level-reporting-validation-requirements/",
    "note": "Distinguishes direct Discover merchants from those contracted through an acquirer; does not publish surcharge terms."
  },
  "mastercardRules": {
    "label": "Mastercard: network rules",
    "url": "https://preview.mastercard.com/content/dam/mccom/shared/business/support/rules-pdfs/mastercard-rules.pdf",
    "note": "US surcharge calculation, customer disclosure and notice provisions."
  },
  "fluidPartner": {
    "label": "Fluid Pay: partner program",
    "url": "https://www.fluidpay.com/become-a-partner",
    "note": "Partner onboarding, supported terminal types, reporting and dispute notifications."
  },
  "fluidPricingTools": {
    "label": "Fluid Pay: dual pricing and cash discounts",
    "url": "https://www.fluidpay.com/articles/how-fluid-pay-supports-fee-programs",
    "note": "Supported pricing programs, hosted payments, virtual terminal and recurring card and ACH payments."
  },
  "fluidSoftware": {
    "label": "Fluid Pay: software partner program",
    "url": "https://www.fluidpay.com/partners/software-isv",
    "note": "Partner-led setup and partner pricing model."
  },
  "stripeActivate": {
    "label": "Stripe: set up an account",
    "url": "https://docs.stripe.com/get-started/account/set-up",
    "note": "Account activation and business information."
  },
  "stripeTerminal": {
    "label": "Stripe: Terminal",
    "url": "https://docs.stripe.com/terminal",
    "note": "In-person payments with Terminal readers and Tap to Pay."
  },
  "stripeBilling": {
    "label": "Stripe: Billing pricing",
    "url": "https://stripe.com/billing/pricing",
    "note": "Stripe Billing subscription management and separately published prices."
  },
  "stripeAch": {
    "label": "Stripe: ACH Direct Debit",
    "url": "https://docs.stripe.com/payments/ach-direct-debit",
    "note": "US bank-account debits and mandates."
  },
  "stripePayouts": {
    "label": "Stripe: payouts",
    "url": "https://docs.stripe.com/payouts",
    "note": "First payout, settlement and payout schedules."
  },
  "stripeDisputes": {
    "label": "Stripe: respond to disputes",
    "url": "https://docs.stripe.com/disputes/responding",
    "note": "Dispute responses through the Dashboard or API."
  },
  "squareHardware": {
    "label": "Square: POS hardware",
    "url": "https://squareup.com/us/en/hardware",
    "note": "Square Reader, Terminal and Register."
  },
  "squareSubscriptions": {
    "label": "Square: customer subscriptions",
    "url": "https://squareup.com/help/us/en/article/7627-get-started-with-subscriptions-in-dashboard",
    "note": "Recurring customer subscription plans."
  },
  "squareTransfers": {
    "label": "Square: transfer options",
    "url": "https://squareup.com/help/us/en/article/3807-deposit-options-with-square",
    "note": "Standard next-business-day transfers and cutoff."
  },
  "squareDisputes": {
    "label": "Square: manage payment disputes",
    "url": "https://squareup.com/help/us/en/article/3882-payment-disputes-walkthrough",
    "note": "Card dispute notifications, Dashboard evidence and ACH reversals."
  },
  "squareExport": {
    "label": "Square: view and search transactions",
    "url": "https://squareup.com/help/us/en/article/5145-transaction-search",
    "note": "Dashboard export of transaction details as CSV."
  },
  "squareRates": {
    "label": "Square: US processing rates",
    "url": "https://squareup.com/help/us/en/article/5068-what-are-square-s-fees",
    "note": "Plan and channel rates, including ACH through Square Invoices."
  },
  "squareSurcharging": {
    "label": "Square: credit card surcharges",
    "url": "https://squareup.com/help/us/en/article/8596-set-up-and-manage-card-surcharges",
    "note": "Separate credit-card surcharge feature with channel limits; does not establish dual pricing or cash discount support."
  },
  "nistRmf": {
    "label": "NIST: AI Risk Management Framework 1.0",
    "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    "note": "Risk ownership, mapping, measurement and management."
  },
  "nistGen": {
    "label": "NIST: Generative AI Profile (AI 600-1)",
    "url": "https://doi.org/10.6028/NIST.AI.600-1",
    "note": "Pre-deployment testing, incident disclosure and monitoring."
  },
  "owaspAgency": {
    "label": "OWASP: Excessive Agency (LLM06:2025)",
    "url": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    "note": "Least privilege, narrow tools, human approval and activity monitoring."
  },
  "owaspInjection": {
    "label": "OWASP: Prompt Injection (LLM01:2025)",
    "url": "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
    "note": "Treat external content as untrusted; separate it from instructions and enforce permissions outside the model."
  },
  "hubspotScopes": {
    "label": "HubSpot: app authentication scopes",
    "url": "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes",
    "note": "Object-specific read and write scopes for CRM contacts."
  },
  "salesforcePermissions": {
    "label": "Salesforce: API security and record sharing",
    "url": "https://developer.salesforce.com/docs/platform/api/guide/sforce-api-concepts-security.html",
    "note": "Permissions and record sharing constrain API access."
  },
  "squareSignup": {
    "label": "Square: set up an account",
    "url": "https://squareup.com/help/us/en/article/5123-square-get-started-guide",
    "note": "Direct signup, activation and bank linking."
  },
  "visaRules": {
    "label": "Visa: Core Rules and Product and Service Rules",
    "url": "https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf",
    "note": "October 2026 edition, U.S. notice and surcharge conditions including written notice before announcement or launch."
  },
  "mastercardMerchant": {
    "label": "Mastercard: U.S. merchant surcharge summary",
    "url": "https://preview.mastercard.com/us/en/business/support/merchant-surcharge-rules.html",
    "note": "Cost-based cap up to 4%, disclosures, debit and prepaid exclusions."
  },
  "mastercardRegistration": {
    "label": "Mastercard: U.S. merchant registration update",
    "url": "https://preview.mastercard.com/us/en/business/support/merchant-surcharge-rules/form.html",
    "note": "U.S. web registration is temporarily waived while notification and registration rules are being updated."
  },
  "discoverRules": {
    "label": "Discover Global Network: operating regulations access",
    "url": "https://servicecenter.discoverglobalnetwork.com/onlineform/contact-us",
    "note": "Discover directs acquirers and processors to its EASI Portal for Operating Regulations."
  },
  "structuredData": {
    "label": "Google: structured data guidelines",
    "url": "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
    "note": "Markup must represent the page and describe content visible to readers."
  },
  "squareCardExport": {
    "label": "Square: export saved cards",
    "url": "https://squareup.com/help/us/en/article/7871-export-card-on-file-to-third-party-payment-processors",
    "note": "Secure transfer of eligible saved cards to a PCI DSS Level 1 processor."
  },
  "squareCardImport": {
    "label": "Square: import saved cards",
    "url": "https://squareup.com/help/us/en/article/7888-import-third-party-card-data-to-square",
    "note": "One-time card import excludes subscription schedules."
  },
  "squareCashDiscount": {
    "label": "Square: cash discounting",
    "url": "https://squareup.com/us/en/the-bottom-line/managing-your-finances/cash-discounting",
    "note": "Configure a discount in Dashboard and apply it to cash purchases."
  },
  "squareTerms": {
    "label": "Square: US Payment Terms",
    "url": "https://squareup.com/us/en/legal/general/payment",
    "note": "Account closure, pending payments and continuing obligations."
  },
  "stripeTerms": {
    "label": "Stripe: Services Agreement",
    "url": "https://stripe.com/legal/ssa",
    "note": "Standard agreement termination through Dashboard."
  }
} as const;
export type SourceId = keyof typeof sources;
