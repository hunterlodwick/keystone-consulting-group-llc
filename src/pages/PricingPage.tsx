import React from 'react';

export default function PricingPage({ onBook }: { onBook: () => void }) {
  return (
    <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <p className="text-teal font-semibold mb-4">KCG pricing</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Pricing built around your business</h1>
      <p className="text-lg text-offwhite/80 max-w-3xl mb-8">Compare the full scope before choosing a service. Payment processing depends on your volume and needs. Website projects start with the pages and content you need, plus integrations and maintenance.</p>
      <button type="button" onClick={onBook} className="bg-teal text-white px-6 py-3 rounded-sm font-semibold hover:bg-teal-soft">Book a Call</button>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <article className="border border-teal/30 rounded-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-4">Fluid Pay plan</h2>
          <p className="text-4xl font-bold text-teal mb-4">$30/month</p>
          <p className="mb-4">This is not an all-in processing claim. Request the full processing proposal and confirm processing charges, gateway costs, equipment, optional software and support costs along with cancellation terms in writing.</p>
          <p className="mb-6">Fluid Pay is partner-only: merchants cannot sign up directly. Apply through Keystone Consulting Group and confirm what is included for your business.</p>
          <div className="flex flex-col gap-3 text-teal underline">
            <a href="/services/payment-processing">Payment processing services</a>
            <a href="/guides/payment-processing">Compare the full processing cost</a>
            <a href="/guides/fluid-pay-vs-stripe">Fluid Pay and Stripe comparison</a>
          </div>
        </article>
        <article className="border border-teal/30 rounded-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-4">Websites and integrations</h2>
          <p className="mb-4">KCG does not publish a fixed website price here. Discuss your project to obtain a proposal based on its scope.</p>
          <p className="mb-6">Define pages, content, design, booking or payment integrations as well as migration and maintenance. Ask for recurring expenses separately and agree who owns the accounts and handles updates.</p>
          <div className="flex flex-col gap-3 text-teal underline">
            <a href="/services/web-design">Website builds</a>
            <a href="/guides/website-cost">How to budget for a website</a>
            <a href="/guides/website-scope">Define your website scope</a>
          </div>
        </article>
      </div>

      <section className="mt-12">
        <h2 className="text-3xl font-bold mb-4">Discuss the scope of other services</h2>
        <p className="text-offwhite/80 mb-6">There is no public list price here for these services. Use the contact form to discuss your requirements and request the terms for the work you need.</p>
        <ul className="grid sm:grid-cols-2 gap-4 text-teal underline">
          {[
            ['crm', 'CRM systems'], ['automations', 'AI implementations'],
            ['seo', 'SEO services'], ['google-business', 'Google Business Profile'],
            ['consulting', 'Consulting'], ['prep-to-sell', 'Prep to sell'],
            ['bpo', 'BPO services'], ['consumer-financing', 'Consumer financing'],
            ['business-loans', 'Business loans'], ['pos-placement', 'POS placement'],
          ].map(([slug, name]) => <li key={slug}><a href={`/services/${slug}`}>{name}</a></li>)}
        </ul>
      </section>
      <section className="mt-12 border-t border-teal/30 pt-8">
        <h2 className="text-3xl font-bold mb-4">Request a proposal for your business</h2>
        <p className="text-offwhite/80 mb-6">Bring a recent processing statement or a list of the pages and workflows you need. Ask for a written scope that separates essential work, optional services, and ongoing expenses.</p>
        <button type="button" onClick={onBook} className="bg-teal text-white px-6 py-3 rounded-sm font-semibold hover:bg-teal-soft">Book a Call</button>
      </section>
    </section>
  );
}
