import React, { useEffect } from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import type { Ebook } from '../types';
import { formatINR } from '../utils/storeLogic';
import { EbookCover } from './EbookCover';

interface WishlistDrawerProps {
  open: boolean;
  ebooks: Ebook[];
  onClose: () => void;
  onRemove: (ebookId: string) => void;
  onAddToCart: (ebook: Ebook) => void;
  onOpenDetail: (slug: string) => void;
  onBrowseStore: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  ebooks,
  onClose,
  onRemove,
  onAddToCart,
  onOpenDetail,
  onBrowseStore,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[#0F1B30] border-l border-slate-700 flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
            <h2
              id="wishlist-drawer-heading"
              className="text-base font-bold text-white"
            >
              Wishlist ({ebooks.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {ebooks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <Heart
                className="w-10 h-10 text-slate-500 mb-3"
                aria-hidden="true"
              />
              <p className="text-base font-bold text-white">
                No saved ebooks yet
              </p>
              <p className="mt-1.5 text-sm text-slate-400">
                Tap the heart icon on any ebook to save it for later reading.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseStore();
                }}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white cursor-pointer"
              >
                Explore Ebooks
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {ebooks.map((ebook) => (
                <li
                  key={ebook.id}
                  className="p-3.5 rounded-lg bg-[#17243A] border border-slate-700/80 space-y-3"
                >
                  <div className="flex gap-3.5">
                    <div className="w-16 shrink-0">
                      <EbookCover ebook={ebook} size="thumb" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        {ebook.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetail(ebook.slug);
                        }}
                        className="text-left text-sm font-bold text-white hover:text-[#60A5FA] leading-snug cursor-pointer"
                      >
                        {ebook.title}
                      </button>
                      <p className="mt-1 text-sm font-bold text-white tabular-nums">
                        {formatINR(ebook.sellingPrice)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(ebook.id)}
                      aria-label={`Remove ${ebook.title} from wishlist`}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-[#0B1220] shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(ebook)}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0B1220] border border-slate-600 text-xs font-bold text-white hover:border-[#2563EB] cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                    Add to Cart
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
