import { CONTACT } from '../content/organization';

export default function NotFoundPage() {
  return (
    <div className="guide-shell">
      <div className="guide-hero">
        <h1>Page not found</h1>
        <p>The address may have changed. Try one of the links below.</p>
        <ul className="guide-question-list">
          <li><a href="/">Home</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/guides">Guides</a></li>
          <li><a href={`mailto:${CONTACT.email}`}>Contact us</a></li>
        </ul>
      </div>
    </div>
  );
}
