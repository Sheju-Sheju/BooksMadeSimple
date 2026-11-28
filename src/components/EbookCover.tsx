import React, { useState } from 'react';
import type { Ebook } from '../types';

interface EbookCoverProps {
  ebook: Ebook;
  size?: 'card' | 'detail' | 'thumb';
  className?: string;
}

export const EbookCover: React.FC<EbookCoverProps> = ({
  ebook,
  size = 'card',
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const zoomScale = ebook.coverZoom ?? 1.0;
  const hasRealCover = !imageError && Boolean(ebook.coverImage?.trim());

  if (!hasRealCover) {
    return (
      <div
        data-testid={`ebook-placeholder-${ebook.slug}`}
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-black border border-slate-800 flex items-center justify-center text-center select-none ${
          size === 'thumb' ? 'p-1.5' : 'p-6'
        } ${className}`}
      >
        <span
          className={`font-bold text-slate-200 leading-snug ${
            size === 'thumb'
              ? 'text-[9px]'
              : size === 'detail'
                ? 'text-lg sm:text-xl'
                : 'text-sm sm:text-base'
          }`}
        >
          Ebook to be posted
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#0F1B30] border border-slate-700/70 select-none ${className}`}
    >
      <img
        src={ebook.coverImage}
        alt={`Cover of ${ebook.title}`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        style={
          zoomScale !== 1
            ? { transform: `scale(${zoomScale})` }
            : undefined
        }
        className="w-full h-full object-cover object-center"
      />

      {/* Subtle top-to-bottom dark editorial scrim for crisp title legibility on cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070D19]/92 via-[#070D19]/25 to-[#070D19]/55"
      />

      {/* Subtle vertical spine highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-white/12 to-transparent"
      />

      {/* Crisp Editorial Cover Typography */}
      {size !== 'thumb' && (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pr-10">
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-300">
              {ebook.category}
            </span>
            {size === 'detail' && (
              <span className="text-[10px] font-medium text-slate-400">
                BooksMadeSimple
              </span>
            )}
          </div>

          <div>
            <p
              className={`font-bold text-white leading-tight text-balance ${
                size === 'detail' ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {ebook.title}
            </p>
            <p className="mt-1.5 text-xs font-medium text-slate-300">
              {ebook.author}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
