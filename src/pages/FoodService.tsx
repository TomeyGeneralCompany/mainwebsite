import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

const tracks = [
  {
    name: 'Mobile Food Service',
    blurb: 'Development of mobile units able to serve events, routes, and high-traffic locations.',
  },
  {
    name: 'Fixed-Location Service',
    blurb: 'Fixed-location food service planned around consistent, dependable daily operation.',
  },
  {
    name: 'Catering & Events',
    blurb: 'Arranged service for gatherings and private functions as capacity is built.',
  },
];

export default function FoodService() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Food Service Operations"
          description="Mobile and fixed-location food service development and operations."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Planned operations</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">In Development</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-3">
              {tracks.map((track, index) => (
                <div
                  key={track.name}
                  className="border-r border-b border-line bg-white/70 p-8 shadow-[inset_0_4px_0_#d8d2c5]"
                >
                  <p className="text-sm font-black tracking-[0.1em] text-body">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-xl font-black uppercase leading-tight text-body">{track.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-body">{track.blurb}</p>
                  <span className="mt-5 inline-block border border-line px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-body">
                    Still In Development
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <h3 className="text-xl font-black uppercase">More Coming Soon</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                We are actively developing our food service operations. Updates will be posted here as new
                offerings come to market.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

