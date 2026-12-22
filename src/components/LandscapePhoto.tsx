import { useState } from 'react';
import { Mountain } from 'lucide-react';
import { LandscapePhotoInfo } from '../data/realPhotos';

interface LandscapePhotoProps {
  photo: LandscapePhotoInfo;
  compact?: boolean;
}

export function LandscapePhoto({ photo, compact = false }: LandscapePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
      <div className={`relative w-full aspect-video bg-slate-200 overflow-hidden`}>
        {!failed ? (
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 via-slate-100 to-emerald-50 p-4 text-center">
            <Mountain size={28} className="text-slate-500" />
            <span className="text-sm font-semibold text-slate-700">{photo.title}</span>
          </div>
        )}
      </div>
      <figcaption className={compact ? 'px-3 py-2 space-y-0.5' : 'px-4 py-2.5 space-y-0.5'}>
        <p className="text-xs font-semibold text-slate-900">{photo.title}</p>
        {!compact && <p className="text-xs leading-relaxed text-slate-600">{photo.caption}</p>}
      </figcaption>
    </figure>
  );
}
