import { Link } from 'react-router-dom';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { assetUrl } from '@/lib/asset';

type Area = {
  title: string;
  text: string;
  href?: string;
  status: 'live' | 'dev';
};

const areas: Area[] = [
  {
    title: 'Publishing & Intellectual Property',
    text: 'Development and management of written works and associated intellectual assets.',
    href: '/publishing',
    status: 'live',
  },
  {
    title: 'Media & Communications',
    text: 'Video production, channel operations, and digital media activity across Dialogike, Cessair Music Company, and Paul Revere Media.',
    href: '/media',
    status: 'live',
  },
  {
    title: 'Specialty Retail',
    text: 'Focused retail operations across selected product categories.',
    href: '/retail',
    status: 'live',
  },
  {
    title: 'Online Retail',
    text: 'Dedicated online storefronts spanning office, janitorial, furniture, and food service supply.',
    href: '/online-retail',
    status: 'live',
  },
  {
    title: 'Food Service Operations',
    text: 'Mobile and fixed-location food service development and operations.',
    href: '/food-service',
    status: 'live',
  },
  {
    title: 'Real Estate & Rental Property',
    text: 'Acquisition, holding, and management of income-producing property.',
    href: '/real-estate',
    status: 'live',
  },
  {
    title: 'IT Systems & Technical Support',
    text: 'Technical infrastructure, systems management, and support services.',
    href: '/it-support',
    status: 'live',
  },
  {
    title: 'Maintenance & Repair',
    text: 'Mechanical work and repair services covering automotive, small engine, and equipment maintenance.',
    href: '/maintenance-repair',
    status: 'live',
  },
  {
    title: 'Contracting & Construction',
    text: 'General contracting and construction capability covering project coordination, build-out, and site work.',
    status: 'dev',
  },
];

const heroPoints = [
  'Owned and controlled operations',
  'Structured systems, not guesswork',
  'Clear communication at every step',
];

const quickStrip = [
  'Publishing',
  'Media',
  'Specialty Retail',
  'Online Retail',
  'Food Service',
  'Real Estate',
  'IT Support',
  'Maintenance & Repair',
  'Apps',
];

const coveragePlaces = [
  'Manistee',
  'Eastlake',
  'Filer City',
  'Stronach',
  'Onekama',
  'Bear Lake',
  'Kaleva',
  'Copemish',
  'Brethren',
  'Wellston',
  'Arcadia',
  'Surrounding townships',
];

const steps = [
  {
    title: 'Reach out',
    text: 'Start the conversation using the contact information at the bottom of this page.',
  },
  {
    title: 'Define the need',
    text: 'Tell us what the work involves, what success looks like, and the timeline you have in mind.',
  },
  {
    title: 'Scope it',
    text: 'We lay out the approach, the structure behind it, and the terms in plain language.',
  },
  {
    title: 'Deliver and support',
    text: 'Work is carried out through structured systems and supported after it is done.',
  },
];

const faqs = [
  {
    question: 'Who is Tomey General Company, LLC?',
    answer:
      'Tomey General Company, LLC operates as a central holding and development structure for a range of owned and controlled business activities. Each area may exist as a direct operation or as a wholly owned subsidiary.',
  },
  {
    question: 'What kinds of businesses do you operate?',
    answer:
      'Publishing and intellectual property, media and communications, specialty and online retail, food service, real estate, IT systems and technical support, and maintenance and repair. Additional areas are in development.',
  },
  {
    question: 'Can I work with more than one area?',
    answer:
      'Yes. The areas are operated as an integrated system rather than isolated ventures, so a single conversation can cover several of them at once.',
  },
  {
    question: 'Do you build software and digital tools?',
    answer:
      'Alongside its operating areas, Tomey General Company, LLC develops software applications and digital tools, covering a wide range of areas. Released apps are listed on the Apps page.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Email us with a short description of what you need and the area it falls under. We will follow up with questions and next steps.',
  },
];

export default function TomeyGeneralHomepage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b-8 border-brand bg-ink text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 28px, #d60d30 28px 30px)',
            }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.35fr_0.65fr] lg:px-8 lg:py-24">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-soft">
                Holding &amp; Development · Tomey General Company LLC
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-[1.04] sm:text-5xl lg:text-6xl">
                Built for steady growth.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
                Tomey General Company, LLC builds, owns, supports, and operates a range of ventures. The focus is
                on doing things right, keeping them stable, and growing them over time — so you always know you
                are getting reliable work, done properly, at a fair price.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] items-center justify-center border-2 border-brand bg-brand px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                >
                  Get In Touch
                </a>
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center border-2 border-teal px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5"
                >
                  View Current Areas
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75">
                {heroPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="font-black text-brand">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col items-center">
              <div className="w-full max-w-[420px] border-8 border-brand bg-white p-3 shadow-[0_0_0_10px_rgba(8,191,193,0.85),0_24px_60px_rgba(0,0,0,0.35)]">
                <img
                  src={assetUrl('assets/logo.png')}
                  alt="Tomey General Company LLC mascot"
                  className="mx-auto h-auto w-full object-contain"
                />
              </div>
              <div className="mt-6 grid w-full max-w-[420px] grid-cols-2 gap-3 border-t-2 border-teal pt-4 text-center text-sm">
                <span className="font-black uppercase tracking-[0.1em] text-white">Position.</span>
                <span className="font-black uppercase tracking-[0.1em] text-white">Build.</span>
                <span className="font-black uppercase tracking-[0.1em] text-brand-soft">Expand.</span>
                <span className="font-black uppercase tracking-[0.1em] text-brand-soft">Sustain.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick strip */}
        <div className="flex overflow-x-auto border-b border-black/20 bg-brand text-xs font-black uppercase tracking-[0.1em] text-white">
          {quickStrip.map((item) => (
            <span
              key={item}
              className="shrink-0 border-r border-black/20 px-4 py-3.5 text-center whitespace-nowrap md:flex-1 md:px-5"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Areas of operation */}
        <section id="services" className="bg-mist">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Services</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl lg:text-5xl">
                Current Areas of Operation
              </h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
              <p className="mt-6 text-lg leading-8 text-body">
                Tomey General Company, LLC operates as a central holding and development structure for a range of
                owned and controlled business activities. The areas below represent active operational nodes, each
                of which may exist as a direct operation or as a wholly owned subsidiary.
              </p>
            </div>

            <div className="mt-12 grid border-l border-t border-line md:grid-cols-2">
              {areas.map((area, index) => {
                const number = String(index + 1).padStart(2, '0');

                if (area.status === 'dev') {
                  return (
                    <div
                      key={area.title}
                      className="border-r border-b border-line bg-white/70 p-8 shadow-[inset_0_4px_0_#d8d2c5]"
                    >
                      <p className="text-sm font-black tracking-[0.1em] text-body">{number}</p>
                      <h3 className="mt-4 text-xl font-black uppercase leading-tight text-body">{area.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-body">{area.text}</p>
                      <span className="mt-5 inline-block border border-line px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-body">
                        Still In Development
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={area.title}
                    to={area.href ?? '/'}
                    className="group border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                  >
                    <p className="text-sm font-black tracking-[0.1em] text-teal-deep">{number}</p>
                    <h3 className="mt-4 text-xl font-black uppercase leading-tight transition group-hover:text-brand">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-body">{area.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-body transition group-hover:text-ink">
                      Learn More
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                );
              })}

              <Link
                to="/apps"
                className="group border-r border-b border-line bg-ink p-8 text-white shadow-[inset_0_4px_0_#08bfc1] transition hover:-translate-y-0.5"
              >
                <p className="text-sm font-black tracking-[0.1em] text-teal">10</p>
                <h3 className="mt-4 flex items-center gap-2 text-xl font-black uppercase leading-tight">
                  <Gamepad2 className="h-5 w-5 text-brand-soft" />
                  Apps
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  Alongside its operating areas, Tomey General Company, LLC develops software applications and
                  digital tools, covering a wide range of areas.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-brand-soft">
                  View Apps
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Dark band: about + mottos */}
        <section id="about" className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-soft">About</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl">
                A company built around long-term footing.
              </h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />

              <div className="mt-8 grid grid-cols-2 border-l border-t border-[#4a463f]">
                {['Deliberate over loud.', 'Structure before scale.', 'Growth that holds.', 'Position. Build. Expand.'].map(
                  (motto, index) => (
                    <span
                      key={motto}
                      className={`border-r border-b border-[#4a463f] p-5 text-sm font-black uppercase tracking-[0.08em] ${
                        index % 2 === 0 ? 'text-brand-soft' : 'text-white'
                      }`}
                    >
                      {motto}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="space-y-6 text-base leading-8 text-white/75">
              <p>
                Tomey General Company, LLC is structured around the noetic cybernetics perspective, and the big
                idea of circular causality, which means that we have a strong conviction that meaningful growth
                emerges from well-ordered systems, not momentary advantages. The company operates as an integrated
                system: observing conditions, responding through feedback, and refining its operations over time.
              </p>
              <p>
                That means building from stable ground, strengthening the systems that support the work, and
                expanding only where the foundation can carry it. Our enterprise believes in noetic unity, so
                from targeted investment, to IT support and maintenance, to food services, entertainment, and
                more to come, we put our best effort into ensuring that all our diverse industries are unified
                by the shared principles of honesty, quality, and clear, trustworthy communication.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">How to get started</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl">
                Plain steps, stated plainly.
              </h2>
            </div>

            <ol className="mt-12 grid border-t-4 border-teal md:grid-cols-2 xl:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="border-r border-b border-line p-7">
                  <span className="inline-grid h-10 w-10 place-items-center border-b-4 border-brand bg-ink font-black text-teal">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 text-lg font-black uppercase leading-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-body">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Coverage */}
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-soft">Coverage</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl">
                Where the work happens.
              </h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
              <p className="mt-6 text-base leading-8 text-white/75">
                We are based in Manistee, Michigan and operate services throughout the Manistee County area. We
                also provide online services, which can be accessed anywhere with an internet connection — so we
                are not limited to Manistee County. If you have a business you would like to enter into the Tomey
                General Company family, we would be more than happy to look it over and discuss it.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex min-h-[48px] items-center justify-center border-2 border-teal px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5"
              >
                Discuss Your Business
              </a>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-white/60">Communities served</p>
              <div className="mt-4 grid grid-cols-2 border-l border-t border-line-dark sm:grid-cols-3">
                {coveragePlaces.map((place, index) => (
                  <span
                    key={place}
                    className={`border-r border-b border-line-dark p-4 text-sm font-black ${
                      index % 2 === 0 ? 'text-brand-soft' : 'text-white'
                    } ${index % 3 === 1 ? 'shadow-[inset_0_-4px_0_#08bfc1]' : ''}`}
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-mist">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Straight answers</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl">
                Before you get in touch.
              </h2>
            </div>

            <div className="mt-12 max-w-4xl border-t border-line">
              {faqs.map((faq) => (
                <details key={faq.question} className="border-b border-line">
                  <summary className="cursor-pointer py-5 pr-8 text-base font-black">{faq.question}</summary>
                  <p className="max-w-3xl pb-5 text-sm leading-7 text-body">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t-8 border-teal bg-brand text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/80">Contact</p>
              <h2 className="mt-3 text-3xl font-black uppercase leading-[1.08] sm:text-4xl">
                Start the conversation.
              </h2>
              <span className="mt-4 block h-[5px] w-20 bg-ink" />
            </div>

            <div>
              <p className="max-w-xl text-lg leading-8 text-white/90">
                For inquiries, business discussion, or future opportunities, use the contact information below.
                A short description of what you need is enough to get started.
              </p>

              <div className="mt-8 border-y border-black/25 py-5">
                <span className="block text-xs font-black uppercase tracking-[0.16em] text-white/80">Email</span>
                <a
                  href="mailto:tomeygeneralcompanyllc@gmail.com"
                  className="mt-2 inline-block text-lg font-black underline decoration-2 underline-offset-4"
                >
                  tomeygeneralcompanyllc@gmail.com
                </a>
                <span className="mt-3 block text-sm text-white/80">
                  Tomey General Company LLC · Position. Build. Expand.
                </span>
              </div>

              <a
                href="mailto:tomeygeneralcompanyllc@gmail.com"
                className="mt-8 inline-flex min-h-[48px] items-center justify-center border-2 border-ink bg-ink px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5"
              >
                Send an Email
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

