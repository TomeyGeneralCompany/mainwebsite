import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Download,
  FileText,
  Gamepad2,
  Layers,
  MailSearch,
  Monitor,
  Send,
  ShoppingBag,
  Smartphone,
  Ticket,
  Video,
} from 'lucide-react';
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
  releaseUrl: string;
  purchaseUrl?: string;
  purchaseLabel?: string;
  footnote?: string;
  downloads: DownloadVariant[];
};

type StoreSoftware = BaseApp & {
  price: string;
  gumroadUrl: string;
  ctaLabel: string;
};

type AppEntry = PlayableApp | DownloadableApp;

const storeSoftware: StoreSoftware[] = [
  {
    name: 'WALT Complete Suite',
    category: 'Full Automation Bundle · All 4 WALT Apps',
    description:
      'Get the full WALT business automation lineup in one bundle — Automatic Invoicing, Automatic Ticketing, Email Scanner, and Outreach / Cold Emailer.',
    icon: Layers,
    price: '$149',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-suite',
    ctaLabel: 'Get WALT Complete Suite — $149',
  },
  {
    name: 'WALT Automatic Invoicing',
    category: 'Automated Billing & Invoices',
    description:
      'Generate, organize, and send client invoices automatically with streamlined local workflows built for small teams and operators.',
    icon: FileText,
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-invoicing',
    ctaLabel: 'Get Automatic Invoicing — $40',
  },
  {
    name: 'WALT Automatic Ticketing',
    category: 'Job & Support Ticket Automation',
    description:
      'Capture incoming requests, open structured work tickets automatically, and keep shop or support queues moving without manual entry.',
    icon: Ticket,
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-ticketing',
    ctaLabel: 'Get Automatic Ticketing — $40',
  },
  {
    name: 'WALT Email Scanner',
    category: 'Inbox Parsing & Extraction',
    description:
      'Scan incoming email threads automatically to surface actionable orders, alerts, and key customer details without digging through clutter.',
    icon: MailSearch,
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-email-scanner',
    ctaLabel: 'Get Email Scanner — $40',
  },
  {
    name: 'WALT Outreach / Cold Emailer',
    category: 'Prospecting & Automated Outreach',
    description:
      'Manage prospect lists and run structured outbound email campaigns directly from your own workstation.',
    icon: Send,
    price: '$40',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/walt-outreach',
    ctaLabel: 'Get Outreach / Cold Emailer — $40',
  },
  {
    name: 'MAVIS Video Pipeline',
    category: 'Local Video Production & Automation',
    description:
      'End-to-end local video production pipeline with automated narration, assembly, and FFmpeg rendering on your own machine.',
    icon: Video,
    logo: assetUrl('assets/mavis-logo.png'),
    price: '$50',
    gumroadUrl: 'https://tomeygeneral.gumroad.com/l/mavis',
    ctaLabel: 'Get MAVIS Video Pipeline — $50',
  },
];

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
      'MAVIS — Media Automation and Video Integration System — is a local-first desktop video production studio developed by Tomey General Company LLC. It runs on your own machine with local AI narration and FFmpeg rendering, available for Windows and Linux.',
    icon: Video,
    logo: assetUrl('assets/mavis-logo.png'),
    version: '0.2.0',
    releaseUrl: 'https://github.com/TomeyGeneralCompany/MAVIS/releases/tag/v0.2.0',
    purchaseUrl: 'https://tomeygeneral.gumroad.com/l/mavis',
    purchaseLabel: 'Buy MAVIS Video Pipeline ($50)',
    footnote: 'Signed machine activation is required after installation on either platform.',
    downloads: [
      {
        platform: 'Windows',
        label: 'Windows 10 / 11 Installer',
        file: 'https://github.com/TomeyGeneralCompany/MAVIS/releases/download/v0.2.0/MAVIS-Setup-0.2.0-Windows.exe',
        fileName: 'MAVIS-Setup-0.2.0-Windows.exe',
        size: '2.1 MB',
        sha256: 'a76ee583af240ff719459ab421f1bf7148995e92448d0d79f3919e31b95f232b',
        installCommand: 'MAVIS-Setup-0.2.0-Windows.exe',
        installNote:
          'Open the graphical installer to set up MAVIS with Ubuntu under WSL 2. May require administrator approval, a restart, internet access, and first-run setup. Launch MAVIS from your desktop or Start menu shortcut.',
      },
      {
        platform: 'Linux',
        label: 'Debian / Ubuntu / Zorin OS',
        file: 'https://github.com/TomeyGeneralCompany/MAVIS/releases/download/v0.2.0/mavis_0.2.0_all.deb',
        fileName: 'mavis_0.2.0_all.deb',
        size: '59 KB',
        sha256: '80a8b8fdf51354d6212b6dd59c1b59aea7d0d83e8d7fc506524d473eaf06aa98',
        installCommand: 'sudo apt install ./mavis_0.2.0_all.deb',
        installNote:
          'Double-click the .deb in your graphical package manager or install with apt. Required dependencies (Python 3, FFmpeg, and build tools) are installed automatically.',
      },
    ],
  },
  {
    kind: 'download',
    name: 'El Grande',
    category: 'Desktop Operations & Outreach Suite',
    description:
      'El Grande is a self-contained local operations and outreach platform developed by Tomey General Company LLC — covering job tickets, appointments, work orders, stock, purchasing, invoices, payments, cashbook, prospect management, and local Qwen3 AI email outreach.',
    icon: Monitor,
    logo: assetUrl('assets/el-grande-logo.png'),
    version: '0.18.29',
    releaseUrl: 'https://github.com/TomeyGeneralCompany/el-grande/releases/tag/v0.18.29',
    footnote: 'For local Qwen3 AI on desktop, install Ollama once and run: ollama pull qwen3:4b',
    downloads: [
      {
        platform: 'Windows Installer',
        label: 'Windows 10 / 11 · One-Click Setup',
        file: 'https://github.com/TomeyGeneralCompany/el-grande/releases/download/v0.18.29/El-Grande-Windows-v0.18.29-Setup.exe',
        fileName: 'El-Grande-Windows-v0.18.29-Setup.exe',
        size: '22.0 MB',
        sha256: 'c7f4f1ad8b04010e3a3346c24824d243069a5848ac2c44e0a48c54a6f79ebf5d',
        installCommand: 'El-Grande-Windows-v0.18.29-Setup.exe',
        installNote:
          'Run the one-click Windows setup wizard. If Windows SmartScreen prompts for an unsigned app, choose More info, then Run anyway.',
      },
      {
        platform: 'Windows Portable',
        label: 'Windows 10 / 11 · USB / No Install',
        file: 'https://github.com/TomeyGeneralCompany/el-grande/releases/download/v0.18.29/El-Grande-Windows-v0.18.29-Portable.zip',
        fileName: 'El-Grande-Windows-v0.18.29-Portable.zip',
        size: '27.5 MB',
        sha256: 'ac6b0916574c6d790c33f9f8a23fcb30037957f8884dc442e761106b184021d9',
        installCommand: 'Extract ZIP and launch El Grande',
        installNote:
          'Self-contained portable package for running from any folder or USB drive without installing.',
      },
      {
        platform: 'macOS',
        label: 'Apple Silicon / Mac DMG',
        file: 'https://github.com/TomeyGeneralCompany/el-grande/releases/download/v0.18.29/El-Grande-macOS-v0.18.29.dmg',
        fileName: 'El-Grande-macOS-v0.18.29.dmg',
        size: '28.4 MB',
        sha256: 'd7a0a56573862498f1d3570c2ad48a32dc4b5b44fc9efcb34eb6e08f0ba88e89',
        installCommand: 'Open DMG → drag El Grande to Applications',
        installNote:
          'Open the disk image and drag El Grande into your Applications folder. On first launch, right-click → Open if macOS Gatekeeper asks.',
      },
      {
        platform: 'Linux',
        label: 'Debian / Ubuntu / Zorin OS',
        file: 'https://github.com/TomeyGeneralCompany/el-grande/releases/download/v0.18.29/el-grande_0.18.29_all.deb',
        fileName: 'el-grande_0.18.29_all.deb',
        size: '268 KB',
        sha256: '7a5bed4440cc1322827dd97e900760d53d770e0bea346569cf52d1f21323f8f4',
        installCommand: 'sudo apt install ./el-grande_0.18.29_all.deb',
        installNote:
          'Install the Debian package and open El Grande from your application menu. Runs the local shop desk and outreach controller automatically.',
      },
      {
        platform: 'ChromeOS',
        label: 'Intel & ARM Chromebooks',
        file: 'https://github.com/TomeyGeneralCompany/el-grande/releases/download/v0.18.29/El-Grande-ChromeOS-v0.18.29.deb',
        fileName: 'El-Grande-ChromeOS-v0.18.29.deb',
        size: '345 KB',
        sha256: 'ec77924751af4cd58288bd1db86978e17e5d9b295fd25dccb7aeda5b1dcf43a0',
        installCommand: 'ChromeOS Settings → Linux → double-click .deb',
        installNote:
          'Enable the Linux development environment in ChromeOS Settings, then double-click the .deb file in the Files app and select "Install with Linux".',
      },
    ],
  },
  {
    kind: 'download',
    name: 'El Grande for Android',
    category: 'Standalone Android Operations & On-Device AI',
    description:
      'Full standalone Android edition of El Grande — offline operations desk, jobs, POS, invoices & PDFs, inventory, safe count, owner vault, prospects, outreach autopilot, power dialer, SMTP/IMAP sending, and on-device local Qwen3 AI.',
    icon: Smartphone,
    logo: assetUrl('assets/el-grande-logo.png'),
    version: '0.18.30',
    releaseUrl: 'https://github.com/TomeyGeneralCompany/el-grande-android/releases/tag/v0.18.30-android',
    footnote: 'Runs 100% locally on your phone with zero runtime cloud dependency once installed.',
    downloads: [
      {
        platform: 'Android',
        label: 'Android 8.0+ (arm64-v8a) · Direct APK',
        file: 'https://github.com/TomeyGeneralCompany/el-grande-android/releases/download/v0.18.30-android/El-Grande-Android-v0.18.30.apk',
        fileName: 'El-Grande-Android-v0.18.30.apk',
        size: '30.3 MB',
        sha256: '276ca751bb8fffd6b6f8e9ebcc984b1310f9be1cd23f59137398b0eb67c1d148',
        installCommand: 'Download APK on phone → tap to install',
        installNote:
          'Allow "Install unknown apps" for your browser or Files app if prompted. Open El Grande, go to the Local AI tab to download Qwen3 1.7B (~1.1 GB) or Qwen3 4B (~2.5 GB) once, and tap Allow Unrestricted Background Running so Autopilot stays active.',
      },
    ],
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
          description="Alongside its operating areas, Tomey General Company, LLC develops software applications and digital tools, covering a wide range of areas. Select an app below to purchase, open, or download it."
        />

        <section className="bg-paper">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-deep">Software Store</p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">WALT &amp; MAVIS Software</h2>
              <span className="mt-4 block h-[5px] w-20 bg-teal" />
            </div>

            <div className="mt-10 grid gap-0 border-l border-t border-line md:grid-cols-2 lg:grid-cols-3">
              {storeSoftware.map((item, index) => (
                <div key={item.name} className={cardClass}>
                  <AppHeading app={item} index={index} badge={item.price} />
                  <div className="mt-6 pt-4 border-t border-line">
                    <a
                      href={item.gumroadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ctaClass}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {item.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 max-w-3xl">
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

                    {app.purchaseUrl && (
                      <div className="mt-6">
                        <a
                          href={app.purchaseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={ctaClass}
                        >
                          <ShoppingBag className="h-4 w-4" />
                          {app.purchaseLabel || 'Purchase License'}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    )}

                    <div className="mt-6 flex-1 space-y-4 border-t border-line pt-5">
                      {app.downloads.map((variant) => (
                        <div key={variant.platform} className="border border-line bg-mist/50 p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <h4 className="text-sm font-black uppercase tracking-[0.12em]">{variant.platform}</h4>
                            <span className="text-[0.65rem] font-black uppercase tracking-[0.14em] text-teal-deep">
                              {variant.label}
                            </span>
                          </div>
                          <p className="mt-1 break-all text-xs text-body">
                            {variant.fileName} · {variant.size}
                          </p>
                          <a
                            href={variant.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-3 ${ctaClass}`}
                          >
                            <Download className="h-4 w-4" />
                            Download for {variant.platform}
                          </a>

                          <details className="mt-3 border-l-4 border-teal bg-white px-3 py-2">
                            <summary className="cursor-pointer text-[0.7rem] font-black uppercase tracking-[0.12em] text-ink">
                              Install instructions &amp; SHA-256
                            </summary>
                            <div className="mt-2 space-y-2">
                              <code className="block break-all bg-ink px-3 py-2 font-mono text-[0.7rem] text-teal">
                                {variant.installCommand}
                              </code>
                              <p className="text-[0.72rem] leading-5 text-body">{variant.installNote}</p>
                              <p className="break-all text-[0.62rem] leading-4 text-body">
                                <span className="font-black uppercase tracking-[0.12em]">SHA-256:</span>{' '}
                                <span className="font-mono">{variant.sha256}</span>
                              </p>
                            </div>
                          </details>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-line pt-4">
                      {app.footnote && <p className="text-xs leading-5 text-body">{app.footnote}</p>}
                      <a
                        href={app.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em] text-teal-deep transition hover:text-ink"
                      >
                        View release notes on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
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
