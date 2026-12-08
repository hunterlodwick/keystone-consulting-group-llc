import type { ReactNode } from 'react';
import { aboutFaq } from '../content/about';
import { SITE } from '../content/guides';
import { BRAND_NAME, CONTACT, FORMATION, FOUNDERS, LEGAL_NAME, PROFILES } from '../content/organization';

const services = [
  ['/services/payment-processing', 'Payment processing consulting'],
  ['/services/web-design', 'Business websites'],
  ['/services/automations', 'AI automation'],
  ['/services/ai-agents', 'AI agents'],
  ['/services/seo', 'Local SEO'],
];

const similarNames = [
  ['keystonecg.com', 'A business and IT consulting firm in the Houston area, Texas'],
  ['keystonecgrp.com', 'A business in Melville, New York'],
  ['thekeystonecg.com', 'A civil engineering and construction consulting firm'],
  ['keystoneconsulting.com', 'Another business that uses a similar name'],
];

const domain = new URL(SITE).hostname.replace(/^www\./, '');

export default function AboutPage() {
  const facts: [string, ReactNode][] = [
    ['Legal name', LEGAL_NAME],
    ['Brand', `${BRAND_NAME} (KCG)`],
    ['Entity type and formation', <>{FORMATION.state} limited liability company. Articles of Organization filed with the Montana Secretary of State on <time dateTime={FORMATION.date}>{FORMATION.dateLabel}</time>.</>],
    ['Operations', 'Operated from Utah and serves clients nationwide'],
    ['Owners', FOUNDERS.map(founder => founder.name).join(' and ')],
    ['Website', <a href={SITE}>{SITE}</a>],
    ['Contact', <><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneLabel}</a></>],
  ];

  return (
    <div className="guide-shell">
      <nav aria-label="Breadcrumb" className="guide-breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span>
      </nav>
      <div className="guide-hero">
        <h1>About {BRAND_NAME}</h1>
        <p>{BRAND_NAME} helps businesses nationwide with payment processing, websites, AI automation and local SEO. We operate from Utah as {LEGAL_NAME}, a Montana limited liability company.</p>
      </div>
      <article className="guide-article">
        <section className="guide-section">
          <h2>Facts at a glance</h2>
          <dl className="divide-y divide-teal/20">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="font-medium">{label}</dt>
                <dd className="min-w-0 break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <p><a href={PROFILES[0]}>Find {BRAND_NAME} on LinkedIn</a></p>
        </section>
        <section className="guide-section">
          <h2>Founders and owners</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {FOUNDERS.map(founder => (
              <div key={founder.id} id={new URL(founder.id).hash.slice(1)}>
                <img src={new URL(founder.image).pathname} alt={founder.name} className="h-56 w-full object-contain" loading="lazy" width={800} height={1200} />
                <h3>{founder.name}</h3>
                <p>Based in {founder.place}.</p>
              </div>
            ))}
          </div>
        </section>
        <section className="guide-section">
          <h2>What we do</h2>
          <ul>{services.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </section>
        <section className="guide-section">
          <h2>Who we are not</h2>
          <p>{LEGAL_NAME} is not affiliated with these businesses that use a similar name.</p>
          <ul>{similarNames.map(([name, description]) => <li key={name}>{name}. {description}.</li>)}</ul>
          <h3>How to tell us apart</h3>
          <ul>
            <li>Our website is {domain}. There are two g's at the end of “consultingg.”</li>
            <li>Our email addresses end in @{domain}.</li>
            <li>Our legal name is {LEGAL_NAME}.</li>
            <li>We are a Montana LLC operated from Utah.</li>
            <li>Our owners are {FOUNDERS.map(founder => founder.name).join(' and ')}.</li>
          </ul>
        </section>
        <section id="faq" className="guide-section">
          <h2>Common questions</h2>
          {aboutFaq.map(({ question, answer }) => (
            <details className="guide-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
      </article>
    </div>
  );
}
