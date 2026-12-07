import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { assetUrl } from '@/lib/asset';

const navItems = [
  { label: 'About', href: assetUrl('#about'), isRoute: false },
  { label: 'Areas', href: assetUrl('#services'), isRoute: false },
  { label: 'Apps', href: '/apps', isRoute: true },
  { label: 'Contact', href: assetUrl('#contact'), isRoute: false },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-teal bg-ink/95 text-white backdrop-blur">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-6 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={assetUrl('assets/logo.png')}
            alt="Tomey General Company LLC"
            className="h-14 w-14 rounded-full border-2 border-brand bg-white object-contain p-0.5"
          />
          <span>
            <span className="block text-base font-black uppercase leading-tight tracking-[0.12em] sm:text-lg sm:tracking-[0.14em]">Tomey General</span>
            <span className="block text-xs font-bold uppercase tracking-[0.22em] text-brand-soft">Company LLC</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold md:flex">
          {navItems.map((item) =>
            item.isRoute ? (
              <Link key={item.label} to={item.href} className="transition hover:text-brand-soft">
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className="transition hover:text-brand-soft">
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={assetUrl('#contact')}
            className="hidden border-2 border-brand bg-brand px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-white shadow-[4px_4px_0_#08bfc1] transition hover:-translate-y-0.5 sm:inline-block"
          >
            Request Service
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="border border-white/40 p-2 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t-2 border-brand bg-ink px-6 pb-4 md:hidden">
          {navItems.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ink-soft py-3 text-sm font-bold"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ink-soft py-3 text-sm font-bold"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}

