import { Link } from 'react-router-dom';
import { assetUrl } from '@/lib/asset';

const mottos = [
  'Observe. Adjust. Amplify.',
  'Deliberate over loud.',
  'Structure before scale.',
  'Growth that holds.',
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink-footer text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <div className="flex items-center gap-4">
          <img
            src={assetUrl('assets/logo.png')}
            alt="Tomey General Company LLC"
            className="h-20 w-20 rounded-full bg-white object-contain p-1 shadow-[0_0_0_3px_#08bfc1]"
          />
          <div>
            <div className="text-lg font-black uppercase tracking-[0.14em]">Tomey General Company LLC</div>
            <div className="mt-1 text-sm text-white/60">Position. Build. Expand.</div>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm font-bold sm:flex-row sm:items-center sm:gap-6">
          <a href="mailto:tomeygeneralcompanyllc@gmail.com" className="text-brand-soft transition hover:text-white">
            Email
          </a>
          <Link to="/apps" className="text-brand-soft transition hover:text-white">
            Apps
          </Link>
          <a href={assetUrl('#contact')} className="text-brand-soft transition hover:text-white">
            Request Service
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-8">
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-soft pt-6 text-sm text-white/60">
          {mottos.map((motto) => (
            <span key={motto}>{motto}</span>
          ))}
        </div>
        <p className="mt-6 text-xs text-white/40">© 2026 Tomey General Company LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}

