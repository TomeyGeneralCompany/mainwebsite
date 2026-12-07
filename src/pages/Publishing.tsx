import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';

const books = [
  {
    title:
      'On the Communal Nature of Commerce, and the Coordination, Opacity, and the Moral Preconditions of Free and Voluntary Exchange in Market Societies',
    url: 'https://www.amazon.com/dp/B0GPCJ8LYR',
  },
  {
    title: 'The Cybernetic Argument for the Trinity',
    url: 'https://www.amazon.com/dp/B0G2K31RX8',
  },
];

export default function Publishing() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Publishing &amp; Intellectual Property"
          description="Development and management of written works and associated intellectual assets."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Published works</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Available Now</h2>
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2">
              {books.map((book, index) => (
                <a
                  key={book.url}
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1] transition hover:-translate-y-0.5"
                >
                  <p className="text-sm font-black tracking-[0.1em] text-teal-deep">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-lg font-black uppercase leading-tight transition group-hover:text-brand">
                    {book.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-body transition group-hover:text-ink">
                    Available on Amazon
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">In development</p>
              <h3 className="mt-2 text-xl font-black uppercase">More Titles On The Way</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                Additional written works and intellectual assets are in development. New titles will be listed
                here as they are released.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

