import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

const focuses = [
  {
    name: 'Acquisition',
    blurb: 'Identifying properties that can hold value and support long-term operation.',
  },
  {
    name: 'Holding & Management',
    blurb: 'Day-to-day management of income-producing property once it is held.',
  },
  {
    name: 'Rental Operations',
    blurb: 'Rental property managed with an emphasis on dependable, well-maintained units.',
  },
];

export default function RealEstate() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Real Estate &amp; Rental Property"
          description="Acquisition, holding, and management of income-producing property."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Focus areas</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">In Development</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-3">
              {focuses.map((focus, index) => (
                <div
                  key={focus.name}
                  className="border-r border-b border-line bg-white/70 p-8 shadow-[inset_0_4px_0_#d8d2c5]"
                >
                  <p className="text-sm font-black tracking-[0.1em] text-body">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-xl font-black uppercase leading-tight text-body">{focus.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-body">{focus.blurb}</p>
                  <span className="mt-5 inline-block border border-line px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-body">
                    Still In Development
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <h3 className="text-xl font-black uppercase">More Coming Soon</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                We are actively developing our real estate and rental property portfolio. Updates will be posted
                here as holdings expand.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

