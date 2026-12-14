import { buyerOffer } from '../content/buyer-offers';

export function BuyerFaq({ path }: { path: string }) {
  const offer = buyerOffer(path);
  if (!offer) return null;
  return <section id="faq" className="mx-auto max-w-6xl px-6 py-12 md:px-12">
    <h2 className="mb-6 font-serif text-3xl text-white">Frequently asked questions</h2>
    {offer.faq.map(({ question, answer }) => <div key={question} className="border-t border-white/10 py-5">
      <h3 className="text-xl font-medium text-white">{question}</h3>
      <p className="mt-2 max-w-3xl leading-relaxed text-offwhite/80">{answer}</p>
    </div>)}
    <nav aria-label="Related services and guides" className="mt-3 flex flex-col items-start gap-3">
      {offer.links.map(({ href, label }) =>
        <a key={href} href={href} className="text-teal-soft underline underline-offset-4 [[data-theme=light]_&]:text-teal">{label}</a>
      )}
    </nav>
  </section>;
}
