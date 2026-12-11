import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '@/lib/asset';

export default function Dromonaut() {
  return (
    <div className="fixed inset-0 bg-[#060b10]">
      <iframe
        src={assetUrl('assets/dromonaut/index.html')}
        title="Dromonaut racing game"
        className="h-full w-full border-0"
        allowFullScreen
      />

      <Link
        to="/apps"
        className="absolute left-4 top-4 inline-flex items-center gap-2 border-2 border-brand bg-ink/90 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_#08bfc1] backdrop-blur transition hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Apps
      </Link>
    </div>
  );
}

