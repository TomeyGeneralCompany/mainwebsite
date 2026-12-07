import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow = 'Services', title, description, children }: PageHeroProps) {
  return (
    <section className="border-b-8 border-teal bg-mist">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-10 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-body transition hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-8 max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          <span className="mt-5 block h-[5px] w-20 bg-teal" />
          {description && <p className="mt-6 max-w-2xl text-lg leading-8 text-body">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

