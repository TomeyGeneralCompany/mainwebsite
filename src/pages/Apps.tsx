import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  FileText,
  Gamepad2,
  Layers,
  MailSearch,
  Send,
  ShoppingBag,
  Ticket,
  Video,
} from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';
import { assetUrl } from '@/lib/asset';

type BaseApp = {
  name: string;
  category: string;
  description: string;
  icon: typeof Gamepad2;
  logo?: string;
};

type PlayableApp = BaseApp & {
  kind: 'play';
  to: string;
  badge: string;
  ctaLabel: string;
};

type StoreApp = BaseApp & {
  kind: 'store';
  price: string;
  gumroadUrl: string;
  ctaLabel: string;
};

type AppEntry = PlayableApp | StoreApp;

const apps: AppEntry[] = [
  {
    kind: 'store',
    name: 'WALT Complete Suite',
    category: 'Full Automation Bundle · All 4 WALT Apps',
    description:
      'Get the full WALT business automation lineup in one bundle — Automatic Invoicing, Automatic Ticketing, Email Scanner, and Outreach / Cold Emailer.',
    icon: Layers,
    logo: assetUrl('assets/walt-logo.png'),
    price: '$149',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-suite',
    ctaLabel: 'Get WALT Complete Suite — $149',
  },
  {
    kind: 'store',
    name: 'WALT Automatic Invoicing',
    category: 'Automated Billing & Invoices',
    description:
      'Generate, organize, and send client invoices automatically with streamlined local workflows built for small teams and operators.',
    icon: FileText,
    logo: assetUrl('assets/walt-logo.png'),
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-invoicing',
    ctaLabel: 'Get Automatic Invoicing — $40',
  },
  {
    kind: 'store',
    name: 'WALT Automatic Ticketing',
    category: 'Job & Support Ticket Automation',
    description:
      'Capture incoming requests, open structured work tickets automatically, and keep shop or support queues moving without manual entry.',
    icon: Ticket,
    logo: assetUrl('assets/walt-logo.png'),
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-ticketing',
    ctaLabel: 'Get Automatic Ticketing — $40',
  },
  {
    kind: 'store',
    name: 'WALT Email Scanner',
    category: 'Inbox Parsing & Extraction',
    description:
      'Scan incoming email threads automatically to surface actionable orders, alerts, and key customer details without digging through clutter.',
    icon: MailSearch,
    logo: assetUrl('assets/walt-logo.png'),
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-email-scanner',
    ctaLabel: 'Get Email Scanner — $40',
  },
  {
    kind: 'store',
    name: 'WALT Outreach / Cold Emailer',
    category: 'Prospecting & Automated Outreach',
    description:
      'Manage prospect lists and run structured outbound email campaigns directly from your own workstation.',
    icon: Send,
    logo: assetUrl('assets/walt-logo.png'),
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-outreach',
    ctaLabel: 'Get Outreach / Cold Emailer — $40',
  },
  {
    kind: 'store',
    name: 'MAVIS Video Pipeline',
    category: 'Local Video Production & Automation',
    description:
      'MAVIS — Media Automation and Video Integration System — is a local-first desktop video production pipeline with automated narration, assembly, and FFmpeg rendering on your own machine.',
    icon: Video,
    logo: assetUrl('assets/mavis-logo.png'),
    price: '$50',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/mavis',
    ctaLabel: 'Get MAVIS Video Pipeline — $50',
  },
  {
    kind: 'play',
    name: 'Dromonaut',
    category: 'Arcade Racing Game',
    description:
      'Dromonaut is a browser-based arcade racer featuring the Tomey General family of companies as competing teams. Jump straight in and play a full race from any device.',
    icon: Gamepad2,
    to: '/apps/dromonaut',
    badge: 'Play Now',
    ctaLabel: 'Play Game',
  },
];

const cardClass = 'group flex flex-col border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1]';

const ctaClass =
  'inline-flex min-h-[44px] items-center justify-center gap-2 self-start border-2 border-brand bg-brand px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] transition hover:-translate-y-0.5';

function AppHeading({ app, index, badge }: { app: BaseApp; index: number; badge: string }) {
  const Icon = app.icon;

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        {app.logo ? (
          <img
            src={app.logo}
            alt={`${app.name} logo`}
            className="h-16 w-16 border-2 border-line bg-white object-contain p-0.5"
          />
        ) : (
          <span className="inline-grid h-12 w-12 place-items-center border-2 border-line bg-mist">
            <Icon className="h-6 w-6 text-ink" />
          </span>
        )}
        <span className="bg-ink px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] tabular-nums text-teal">
          {badge}
        </span>
      </div>

      <p className="mt-6 text-sm font-black tracking-[0.1em] text-teal-deep">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="mt-2 text-xl font-black uppercase leading-tight transition group-hover:text-brand">{app.name}</h3>
      <p className="mt-1 text-[0.65rem] font-black uppercase tracking-[0.16em] text-body">{app.category}</p>
      <p className="mt-4 flex-1 text-sm leading-7 text-body">{app.description}</p>
    </>
  );
}

export default function Apps() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main>
        <PageHero
          title="Apps"
          description="Alongside its operating areas, Tomey General Company, LLC develops software applications and digital tools, covering a wide range of areas."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Tomey General Software</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Available Apps</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
              {apps.map((app, index) => {
                if (app.kind === 'play') {
                  return (
                    <Link key={app.name} to={app.to} className={`${cardClass} transition hover:-translate-y-0.5`}>
                      <AppHeading app={app} index={index} badge={app.badge} />
                      <span className={`mt-6 ${ctaClass}`}>
                        {app.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  );
                }

                return (
                  <div key={app.name} className={cardClass}>
                    <AppHeading app={app} index={index} badge={app.price} />
                    <div className="mt-6 border-t border-line pt-4">
                      <a
                        href={app.gumroadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={ctaClass}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        {app.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 border-l-[12px] border-teal bg-mist p-8">
              <h3 className="text-xl font-black uppercase">More Apps In Development</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-body">
                Additional software applications and digital tools are in development and will be published on this
                page as they are released. If you have a project in mind, reach out using the contact information
                below.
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
