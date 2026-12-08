import React, { useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
  Mountain,
  LayoutDashboard,
  ShoppingCart,
  Car,
  Wifi,
  Bug,
  Truck,
  Layers,
  Lock,
  Bot,
  Database,
  Workflow,
  Scissors,
  Signpost,
  PenTool,
  Snowflake,
  Code
} from 'lucide-react';
import { ContactForm } from '../App';

// Scroll animation hook
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const PROJECTS = [
  {
    name: "Ensign Properties Management",
    label: "Ensign Properties",
    url: "https://www.ensignpropertiesmanagement.com",
    domain: "ensignpropertiesmanagement.com",
    screenshot: "ensign-properties",
    desc: "Rentals fill faster when tenants can browse and filter listings, then apply online. No phone tag, no empty units sitting on the market for weeks while the phone never rings.",
    tags: ["Property Management", "Listings", "Search"],
    icon: Building2,
    isConfidential: false
  },
  {
    name: "Collective Covet",
    label: "Collective Covet",
    url: "https://www.collectivecovet.com",
    domain: "collectivecovet.com",
    screenshot: "collective-covet",
    desc: "To book a tattoo with Vanessa, clients used to fill out a Google Form and message her on Instagram. Now they book on her Lehi studio site. They pay the deposit and send Vanessa the design details there, too.",
    tags: ["Tattoo Studio", "Online Booking", "Deposits"],
    icon: PenTool,
    isConfidential: false
  },
  {
    name: "Gill Signs",
    label: "Gill Signs",
    url: "https://gillsigns.com",
    domain: "gillsigns.com",
    screenshot: "gill-signs",
    desc: "Debbie's family sign shop in Sedalia has been around nearly 40 years. Custom jobs vary too much to post prices. We built the site around a quote request, with a page for each service and a gallery of past jobs. The assistant answers customer questions, so nobody has to call in.",
    tags: ["Signs & Graphics", "Quote Requests", "Site Assistant"],
    icon: Signpost,
    isConfidential: false
  },
  {
    name: "The Arcade Co",
    label: "The Arcade Co",
    url: "https://www.thearcadeco.com/",
    domain: "thearcadeco.com",
    screenshot: "the-arcade-co",
    desc: "An online showroom for arcade machines and pinball. Shoppers can compare cabinet dimensions, power needs, and delivery details before choosing a machine.",
    tags: ["E-commerce", "Product Catalog", "Product Details"],
    icon: ShoppingCart,
    isConfidential: false
  },
  {
    name: "My Christmas Lights Installation",
    label: "My Christmas Lights",
    url: "https://mychristmaslightinstallation.com",
    domain: "mychristmaslightinstallation.com",
    screenshot: "my-christmas-lights",
    desc: "Anthony wanted a site of his own for his seasonal Christmas lights business, separate from his window cleaning company. We built it so homeowners and businesses can rent a setup or use the lights they already own, then request a quote.",
    tags: ["Holiday Lighting", "Seasonal Site", "Quote Requests"],
    icon: Snowflake,
    isConfidential: false
  },
  {
    name: "Prism Silks",
    label: "Prism Silks",
    url: "https://www.prismsilks.com",
    domain: "prismsilks.com",
    screenshot: "prism-silks",
    desc: "A 25-year fabric shop paying $38,000 to $48,000 a year in platform fees. We built her a real storefront, one catalog brain under Etsy, eBay, and the new shop, and an assistant that answers what she used to retype by hand. Oversells stopped. Cards clear without the marketplace cut.",
    tags: ["E-commerce", "Inventory Sync", "Payment Savings", "AI Assistant"],
    icon: Scissors,
    isConfidential: false
  },
  {
    name: "Ironwood Motorsports",
    label: "Ironwood Motorsports",
    url: "https://ironwoodmotorsports.com/",
    domain: "ironwoodmotorsports.com",
    screenshot: "ironwood-motorsports",
    desc: "A Sedalia dealership and window tinting site. Shoppers can search vehicles by make or model, while tint and ceramic coating customers have dedicated service pages.",
    tags: ["Automotive", "Inventory Search", "Service Pages"],
    icon: Car,
    isConfidential: false
  },
  {
    name: "AT&T Fiber Internet",
    label: "AT&T Fiber",
    url: "https://www.attfiber-internet.com",
    domain: "attfiber-internet.com",
    screenshot: "att-fiber",
    desc: "33 pages built to rank. When someone searches \"AT&T fiber near me,\" this site shows up. Organic leads from Google, not paid ad spend.",
    tags: ["SEO", "AEO", "33 Pages", "Content Strategy"],
    icon: Wifi,
    isConfidential: false
  },
  {
    name: "Avada Pest Control",
    label: "Avada Pest",
    url: "https://avada-pest-control.vercel.app",
    domain: "avada-pest-control.vercel.app",
    screenshot: "avada-pest",
    desc: "80+ pages, each targeting a different pest, a different city, a different question homeowners actually type into Google. The phone rings before the competition shows up in the results.",
    tags: ["SEO", "80+ Pages", "Local Search", "Pest Control"],
    icon: Bug,
    isConfidential: false
  },
  {
    name: "Mexpresso Utah",
    label: "Mexpresso Utah",
    url: "https://www.mexpressoutah.com",
    domain: "mexpressoutah.com",
    screenshot: "mexpresso",
    desc: "The owner updates today's location from their phone. No developer, no email, no \"where are you parked?\" texts. Customers check the site and show up.",
    tags: ["Food Truck", "Custom CMS", "Location Updates"],
    icon: Truck,
    isConfidential: false
  },
  {
    name: "Sego Flooring SWFL",
    label: "Sego Flooring",
    url: "https://www.segoflooringswfl.com",
    domain: "segoflooringswfl.com",
    screenshot: "sego-flooring",
    desc: "3D animations that make a flooring showroom feel like walking the room. Every page built to move the visitor toward booking, not browsing. The form fills, the calendar fills.",
    tags: ["3D Animation", "Flooring", "Appointment Booking", "High Conversion"],
    icon: Layers,
    isConfidential: false
  },
  {
    name: "Teton Reach",
    label: "Teton Reach",
    url: "https://www.tetonreach.com",
    domain: "tetonreach.com",
    screenshot: "teton-reach",
    desc: "When referrals aren't enough, this site makes cold prospects feel like they already know you. Clean design that earns trust before the first conversation ever happens.",
    tags: ["Professional Services", "Web Design"],
    icon: Mountain,
    isConfidential: false
  },
  {
    name: "Keystone OS Dashboard",
    label: "Keystone OS",
    url: "https://keystone-os-dashboard.vercel.app",
    domain: "keystone-os-dashboard.vercel.app",
    screenshot: "keystone-os",
    desc: "Every project, client and deadline in one place. We built this to run our own agency. Now we can build one shaped around how your team actually works.",
    tags: ["Custom CRM", "Kanban", "Internal Tools"],
    icon: LayoutDashboard,
    isConfidential: true
  }
];

const CUSTOM_BUILDS = [
  {
    title: "AI Chat Assistants",
    desc: "Answer stock, pricing and policy questions in real time so customers get what they need and you stop playing phone tag for hours every day.",
    icon: Bot
  },
  {
    title: "Operations Dashboards",
    desc: "Replace the spreadsheet stack with a tool your team actually opens. Job tracking, pipelines and live reporting in one place.",
    icon: LayoutDashboard
  },
  {
    title: "CRM Systems",
    desc: "Pipelines and customer records built around how your business sells, not how a software vendor decided you should.",
    icon: Database
  },
  {
    title: "Automated Workflows",
    desc: "Connect your site, CRM, invoicing, and scheduling so data moves on its own. No one copies and pastes anything.",
    icon: Workflow
  }
];

const LINKED_WORK_CARDS = new Set(["ensign-properties", "ironwood-motorsports", "prism-silks"]);

interface WorkPageProps {
  onOpenModal: (title: string, content: React.ReactNode) => void;
  onNavigate: (path: string) => void;
}

export default function WorkPage({ onOpenModal, onNavigate }: WorkPageProps) {
  useScrollAnimation();

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const target = LINKED_WORK_CARDS.has(slug)
      ? document.getElementById(slug)
      : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (!slug) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="animate-on-scroll max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal/10 border border-teal/20 text-teal text-xs font-medium uppercase tracking-wider mb-8">
              <Code className="w-3.5 h-3.5" />
              Portfolio
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.1] text-balance">
              Selected Work
            </h1>
            <p className="text-offwhite/70 text-lg md:text-xl font-light leading-relaxed">
              Websites and custom software that make the phone ring, fill the calendar, and keep customers finding you on Google. Built for small businesses that can't afford to wait.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-20 md:pb-28 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <div
                key={project.screenshot}
                className="animate-on-scroll"
                style={{ transitionDelay: `${Math.min(i, 5) * 60}ms` }}
              >
                <article id={LINKED_WORK_CARDS.has(project.screenshot) ? project.screenshot : undefined} aria-labelledby={LINKED_WORK_CARDS.has(project.screenshot) ? `work-title-${project.screenshot}` : undefined} tabIndex={LINKED_WORK_CARDS.has(project.screenshot) ? -1 : undefined} className="group flex h-full scroll-mt-24 flex-col bg-slate-dark/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal border border-white/5 rounded-2xl overflow-hidden transition-colors duration-300 hover:border-teal/30">
                  {/* Preview */}
                  <div className="bg-charcoal-dark border-b border-white/5">
                    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 transition-colors duration-300 group-hover:border-teal/40">
                      <span className="w-2 h-2 rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-teal/50"></span>
                      <span className="w-2 h-2 rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-teal/30"></span>
                      <span className="w-2 h-2 rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-teal/20"></span>
                      <div className="ml-2 min-w-0 flex-1 rounded-sm bg-white/5 px-2.5 py-1">
                        <span className="block truncate font-mono text-[10px] text-offwhite/50">
                          {project.isConfidential ? 'internal · not publicly hosted' : project.domain}
                        </span>
                      </div>
                    </div>
                    <div className="aspect-[800/515] overflow-hidden">
                      <img
                        src={`/screenshots/previews/${project.screenshot}.jpg`}
                        alt={`${project.name} website preview`}
                        width="800"
                        height="515"
                        loading={i < 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Detail */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-teal tracking-[0.2em]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-xl text-white leading-tight truncate">
                        {project.label}
                      </span>
                      <project.icon className="ml-auto w-4 h-4 flex-shrink-0 text-teal/40" strokeWidth={1.5} />
                    </div>

                    <div className="my-4 h-px bg-white/5"></div>

                    <h3 id={LINKED_WORK_CARDS.has(project.screenshot) ? `work-title-${project.screenshot}` : undefined} className="text-lg text-white font-medium mb-3 leading-snug">{project.name}</h3>
                    <p className="text-offwhite/60 text-sm font-light leading-relaxed mb-6">{project.desc}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-offwhite/60 text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.isConfidential ? (
                      <p className="mt-auto flex items-center justify-center gap-2 w-full px-5 py-3 border border-white/10 text-offwhite/40 text-xs font-medium rounded-sm text-center">
                        <Lock className="w-3.5 h-3.5 flex-shrink-0" />
                        Internal Tool, Available as a Custom Build
                      </p>
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-transparent border border-white/20 text-white text-sm font-medium rounded-sm transition-colors duration-300 hover:bg-white/5 hover:border-teal/40"
                        aria-label={`Visit ${project.name} (opens in a new tab)`}
                      >
                        Visit Site <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Software */}
      <section className="py-20 md:py-28 bg-charcoal-dark/40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="animate-on-scroll max-w-3xl mb-14">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-5">Custom Software Builds</h2>
            <p className="text-offwhite/70 text-lg font-light leading-relaxed">
              The website is the front door. The software behind it is the engine. We build AI assistants that answer customers at 2 AM, dashboards that replace the spreadsheet stack, CRMs shaped around how your team actually sells, and automations that move data so nobody has to copy and paste it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {CUSTOM_BUILDS.map((build, i) => (
              <div
                key={build.title}
                className="animate-on-scroll bg-slate-dark/30 border border-white/5 rounded-2xl p-6 transition-colors duration-300 hover:border-teal/30"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center mb-5">
                  <build.icon className="w-5 h-5 text-teal" />
                </div>
                <h3 className="text-base text-white font-medium mb-3">{build.title}</h3>
                <p className="text-offwhite/60 text-sm font-light leading-relaxed">{build.desc}</p>
              </div>
            ))}
          </div>

          <div className="animate-on-scroll flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onOpenModal("Schedule a Call", <ContactForm />)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal text-white font-medium rounded-sm transition-colors duration-300 hover:bg-teal-soft"
            >
              Schedule a Call <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-white/20 text-white font-medium rounded-sm transition-colors duration-300 hover:bg-white/5 hover:border-white/40"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* Powered by */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-center gap-2.5 text-offwhite/40">
            <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <polygon points="50,5 15,70 50,95" fill="#008080" />
              <polygon points="50,5 85,70 50,95" fill="#4A4A4A" />
              <polygon points="15,70 30,65 50,80 50,95" fill="#008080" />
            </svg>
            <span className="text-xs tracking-wide">Powered by Keystone Consulting</span>
          </div>
        </div>
      </section>
    </div>
  );
}
