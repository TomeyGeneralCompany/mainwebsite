import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Gamepad2 } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import PageHero from '@/components/site/PageHero';
import { assetUrl } from '@/lib/asset';

type DownloadVariant = {
  platform: string;
  label: string;
  file: string;
  fileName: string;
  size: string;
  sha256: string;
  installCommand: string;
  installNote: string;
};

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
};

type DownloadableApp = BaseApp & {
  kind: 'download';
  version: string;
  downloads: DownloadVariant[];
};

type AppEntry = PlayableApp | DownloadableApp;

const apps: AppEntry[] = [
  {
    kind: 'play',
    name: 'Dromonaut',
    category: 'Arcade Racing Game',
    description:
      'Dromonaut is a browser-based arcade racer featuring the Tomey General family of companies as competing teams. Jump straight in and play a full race from any device.',
    icon: Gamepad2,
    to: '/apps/dromonaut',
  },
  {
    kind: 'download',
    name: 'MAVIS',
    category: 'Local Video Production Studio',
    description:
      'MAVIS — Media Automation and Video Integration System — is a local video production studio developed by Tomey General Company LLC. It installs and runs on your own machine, with builds available for Windows and Linux.',
    icon: Gamepad2,
    logo: assetUrl('assets/mavis-logo.png'),
    version: '0.1.1',
    downloads: [
      {
        platform: 'Windows',
        label: 'Windows 10 / 11',
        file: assetUrl('downloads/mavis_0.1.1_windows_setup.exe'),
        fileName: 'MAVIS-Windows-Setup.exe',
        size: '77 MB',
        sha256: '0b0a4dbb69a88ba4bae7adba3d78b354c6013a7e73dbb1a6e1bf0f7869fec024',
        installCommand: 'MAVIS-Windows-Setup.exe',
        installNote: 'Download and run the installer. Windows may show a SmartScreen prompt for an unsigned app — choose More info, then Run anyway.',
      },
      {
        platform: 'Linux',
        label: 'Debian / Ubuntu',
        file: assetUrl('downloads/mavis_0.1.1_all.deb'),
        fileName: 'mavis_0.1.1_all.deb',
        size: '58 KB',
        sha256: '1370d4889e5b368dc2d34450dc9d3b4b433ef5ac4fa9368b79848fdb37bddfdb',
        installCommand: 'sudo apt install ./mavis_0.1.1_all.deb',
        installNote: 'apt installs the required dependencies, including Python 3, FFmpeg, and build tools.',
      },
    ],
  },
];

const cardClass = 'group flex flex-col border-r border-b border-line bg-white p-8 shadow-[inset_0_4px_0_#08bfc1]';

const ctaClass =
  'inline-flex min-h-[48px] items-center justify-center gap-2 self-start border-2 border-brand bg-brand px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] transition hover:-translate-y-0.5';

function AppHeading({ app, index, badge }: { app: AppEntry; index: number; badge: string }) {
  const Icon = app.icon;

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        {app.logo ? (
          <img
            src={app.logo}
            alt={`${app.name} logo`}
            className="h-16 w-16 border-2 border-line bg-white object-contain"
          />
        ) : (
          <span className="inline-grid h-12 w-12 place-items-center border-2 border-line bg-mist">
            <Icon className="h-6 w-6 text-ink" />
          </span>
        )}
        <span className="bg-ink px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-teal">{badge}</span>
      </div>

      <p className="mt-6 text-sm font-black tracking-[0.1em] text-teal-deep">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="mt-2 text-xl font-black uppercase leading-tight transition group-hover:text-brand">{app.name}</h3>
      <p className="mt-1 text-[0.65rem] font-black uppercase tracking-[0.16em] text-body">{app.category}</p>
      <p className="mt-4 text-sm leading-7 text-body">{app.description}</p>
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
          description="Alongside its operating areas, Tomey General Company, LLC develops software applications and digital tools, covering a wide range of areas. Select an app below to open or download it."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Available apps</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">Play Or Download</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2">
              {apps.map((app, index) => {
                if (app.kind === 'play') {
                  return (
                    <Link key={app.name} to={app.to} className={`${cardClass} transition hover:-translate-y-0.5`}>
                      <AppHeading app={app} index={index} badge="Play Now" />
                      <span className={`mt-6 ${ctaClass}`}>
                        Play Game
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  );
                }

                return (
                  <div key={app.name} className={cardClass}>
                    <AppHeading app={app} index={index} badge={`Version ${app.version}`} />

                    <div className="mt-5 space-y-5 border-t border-line pt-5">
                      {app.downloads.map((variant) => (
                        <div key={variant.platform}>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <h4 className="text-sm font-black uppercase tracking-[0.12em]">{variant.platform}</h4>
                            <span className="text-[0.65rem] font-black uppercase tracking-[0.14em] text-teal-deep">
                              {variant.label}
                            </span>
                          </div>

                          <p className="mt-1 break-all text-xs text-body">
                            {variant.fileName} · {variant.size}
                          </p>

                          <a href={variant.file} download={variant.fileName} className={`mt-3 ${ctaClass}`}>
                            <Download className="h-4 w-4" />
                            Download for {variant.platform}
                          </a>

                          <div className="mt-3 border-l-4 border-teal bg-mist p-3">
                            <code className="block break-all bg-ink px-3 py-2 font-mono text-[0.7rem] text-teal">
                              {variant.installCommand}
                            </code>
                            <p className="mt-2 text-[0.7rem] leading-5 text-body">{variant.installNote}</p>
                          </div>

                          <p className="mt-2 break-all text-[0.6rem] leading-4 text-body">
                            <span className="font-black uppercase tracking-[0.12em]">SHA-256:</span>{' '}
                            <span className="font-mono">{variant.sha256}</span>
                          </p>
                        </div>
                      ))}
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
