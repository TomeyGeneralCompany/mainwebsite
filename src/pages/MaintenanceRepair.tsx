import { ArrowUpRight, MapPin, Wrench } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

type Company = {
  name: string;
  tag: string;
  location: string;
  description: string;
  url: string;
};

const companies: Company[] = [
  {
    name: 'All by Devoll LLC',
    tag: 'Mobile Mechanics',
    location: 'Manistee County, Michigan',
    description:
      'All by Devoll LLC is a mobile mechanics company serving Manistee County. The mobile model brings mechanical work and repair directly to the customer, so service can take place wherever the vehicle or equipment is kept rather than requiring it to be brought in.',
    url: 'https://allbydevoll.com/',
  },
];

export default function MaintenanceRepair() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Maintenance &amp; Repair"
          description="Mechanical work and repair services covering automotive, small engine, and equipment maintenance. The area is served by independent mechanical operations, listed below as they come online."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Operating companies</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Who We Work With</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line lg:grid-cols-2">
              {companies.map((company) => (
                <a
                  key={company.name}
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                >
                  <span className="inline-grid h-12 w-12 place-items-center border-2 border-line bg-mist">
                    <Wrench className="h-6 w-6 text-ink" />
                  </span>

                  <h3 className="mt-6 text-xl font-black uppercase leading-tight transition group-hover:text-brand">
                    {company.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.65rem] font-black uppercase tracking-[0.14em]">
                    <span className="bg-ink px-3 py-1 text-teal">{company.tag}</span>
                    <span className="inline-flex items-center gap-1.5 text-body">
                      <MapPin className="h-3.5 w-3.5" />
                      {company.location}
                    </span>
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-7 text-body">{company.description}</p>

                  <span className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 self-start border-2 border-brand bg-brand px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] transition group-hover:-translate-y-0.5">
                    Visit allbydevoll.com
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <h3 className="text-xl font-black uppercase">Growing the Roster</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                Additional mechanical service operations are under review and will be listed here as they are
                brought on. If you provide mechanical work or repair services in the region and would like to be
                considered, reach out using the contact information below.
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

