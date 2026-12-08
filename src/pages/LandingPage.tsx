import { ArrowRight } from 'lucide-react';
import { landingPages } from '../content/landing-pages';

export default function LandingPage({ page }: { page: (typeof landingPages)[number] }) {
  return <div className="guides-layout">
    <article className="guides-container">
      <nav aria-label="Breadcrumb" className="guide-breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span>
        <a href="/services">Services</a><span aria-hidden="true">/</span>
        <span aria-current="page">{page.label}</span>
      </nav>
      <header className="guide-hero">
        <h1>{page.title}</h1>
        <p className="guide-answer" data-answer-first="true">{page.opening}</p>
        <a className="guide-button" href="/#book-a-call">Book a call <ArrowRight size={17} aria-hidden="true" /></a>
      </header>
      <div className="guide-article max-w-4xl">
        {page.sections.map(section => <section key={section.heading} className="guide-section">
          <h2>{section.heading}</h2>
          {section.body && <p>{section.body}</p>}
          {section.steps && <ol>{section.steps.map(step => <li key={step.label}><strong>{step.label}</strong><p>{step.text}</p></li>)}</ol>}
          {section.links && <ul>{section.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
        </section>)}
        {page.table && <section className="guide-section">
          <h2>{page.table.heading}</h2>
          <div className="guide-table-scroll">
            <table>
              <thead><tr>{page.table.headings.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
              <tbody>{page.table.rows.map(([scenario, check]) => <tr key={scenario}>
                <th scope="row">{scenario}</th><td data-label={page.table?.headings[1]}>{check}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </section>}
        {page.fit && <div className="grid gap-6 md:grid-cols-2">
          <section className="guide-section"><h2>Who it is for</h2><p>{page.fit.for}</p></section>
          <section className="guide-section"><h2>Who it is not for</h2><p>{page.fit.against}</p></section>
        </div>}
        <section id="faq" className="guide-section">
          <h2>Frequently asked questions</h2>
          {page.faq.map(item => <details className="guide-faq" key={item.question} open><summary>{item.question}</summary><p>{item.answer}</p></details>)}
        </section>
        <section className="guide-section">
          <h2>Related services and guides</h2>
          <ul className="guide-question-list">{page.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
          <a className="guide-button mt-6" href="/#book-a-call">Book a call <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </article>
  </div>;
}
