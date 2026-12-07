import { ArrowUpRight, Briefcase, SprayCan, Armchair, UtensilsCrossed } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

type Storefront = {
  title: string;
  description: string;
  icon: typeof Briefcase;
  url: string | null;
};

const storefronts: Storefront[] = [
  {
    title: 'Office',
    description:
      'Office supplies, paper products, desk essentials, and everyday workplace consumables for businesses and home offices.',
    icon: Briefcase,
    url: 'https://tomeygeneralcompany.github.io/Office-Storefront/',
  },
  {
    title: 'Janitorial',
    description:
      'Cleaning chemicals, sanitation supplies, restroom care, and maintenance equipment for facilities of any size.',
    icon: SprayCan,
    url: null,
  },
  {
    title: 'Furniture',
    description:
      'Desks, seating, storage, and commercial furnishings selected for durability and long service life.',
    icon: Armchair,
    url: null,
  },
  {
    title: 'Food Service',
    description:
      'Disposables, smallwares, and front- and back-of-house supplies for kitchens, cafes, and mobile operations.',
    icon: UtensilsCrossed,
    url: null,
  },
];

export default function OnlineRetail() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Online Retail"
          description="Tomey General Company, LLC operates a growing group of online storefronts, each dedicated to a specific supply category. Select a storefront below to browse its catalog. Additional storefronts are being developed and will be added as they come online."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Storefronts</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Browse By Category</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2">
              {storefronts.map((store, index) => {
                const Icon = store.icon;
                const isLive = Boolean(store.url);

                const body = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-grid h-12 w-12 place-items-center border-2 border-line bg-mist">
                        <Icon className="h-6 w-6 text-ink" />
                      </span>
                      <span
                        className={`px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] ${
                          isLive ? 'bg-ink text-teal' : 'border border-line text-body'
                        }`}
                      >
                        {isLive ? 'Open' : 'In Development'}
                      </span>
                    </div>

                    <p className="mt-6 text-sm font-black tracking-[0.1em] text-teal-deep">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3
                      className={`mt-2 text-xl font-black uppercase leading-tight ${
                        isLive ? 'transition group-hover:text-brand' : 'text-body'
                      }`}
                    >
                      {store.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-body">{store.description}</p>

                    <span
                      className={`mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] ${
                        isLive ? 'text-body transition group-hover:text-ink' : 'text-body'
                      }`}
                    >
                      {isLive ? 'Visit Storefront' : 'Coming Soon'}
                      {isLive && <ArrowUpRight className="h-4 w-4" />}
                    </span>
                  </>
                );

                if (isLive && store.url) {
                  return (
                    <a
                      key={store.title}
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                    >
                      {body}
                    </a>
                  );
                }

                return (
                  <div
                    key={store.title}
                    className="flex flex-col border-r border-b border-line bg-white/70 p-8 shadow-[inset_0_4px_0_#d8d2c5]"
                  >
                    {body}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <h3 className="text-xl font-black uppercase">Expanding One Storefront at a Time</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                Each storefront is built and stabilized before the next is launched, so catalogs stay accurate and
                fulfillment stays dependable. If you are looking for a category that is not yet live, reach out
                and we will let you know where it sits in the development queue.
              </p>
              <a
                href="mailto:tomeygeneralcompanyllc@gmail.com"
                className="mt-6 inline-flex min-h-[48px] items-center justify-center border-2 border-ink bg-ink px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

