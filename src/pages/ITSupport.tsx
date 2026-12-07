import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

const services = [
  { title: 'Infrastructure Setup & Management', text: 'Network setup, device configuration, and ongoing system upkeep.' },
  { title: 'Maintenance & Repair', text: 'Diagnosing and fixing hardware and software issues.' },
  { title: 'On-Site & Remote Support', text: 'Direct support for day-to-day technical problems.' },
  { title: 'System Deployment', text: 'Installing and configuring new systems and equipment.' },
  { title: 'Ongoing Support', text: 'Routine maintenance and responsive service to prevent downtime.' },
];

export default function ITSupport() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero title="IT Systems &amp; Technical Support" />

        <section className="bg-mist">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Overview</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">What This Division Does</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
              <p className="mt-6 text-base leading-8 text-body">
                This division handles external IT work. The focus is straightforward: keep systems running, fix
                problems when they show up, and make sure infrastructure holds up over time.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Services</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">What We Handle</h2>
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1]"
                >
                  <p className="text-sm font-black tracking-[0.1em] text-teal-deep">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-lg font-black uppercase leading-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-body">{service.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-soft">Approach</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Reliability And Follow-Through</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
              <div className="mt-6 space-y-3 text-base leading-8 text-white/75">
                <p>Work is done with an emphasis on reliability and follow-through.</p>
                <p>No overcomplication — just systems that work and stay working.</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-soft">Position within the company</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Internal And External</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
              <p className="mt-6 text-base leading-8 text-white/75">
                This operates as an external service line and also supports internal operations where needed.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Our clients</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Working Relationships</h2>
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2">
              <div className="border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1]">
                <h3 className="text-lg font-black uppercase">Gardener Tree Service LLC</h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  We provide ongoing IT systems support and technical infrastructure management for Gardener Tree
                  Service LLC. Our partnership has been built on reliable service delivery with zero complaints.
                </p>
                <span className="mt-5 inline-block border border-teal bg-teal-soft px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-teal-deep">
                  Active Client — No Complaints
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

