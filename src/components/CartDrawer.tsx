import React, { useEffect } from 'react';
import { MessageCircle, ShoppingCart, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types';
import {
  buildWhatsAppCartOrderUrl,
  calculateCartTotals,
  formatINR,
} from '../utils/storeLogic';
import { EbookCover } from './EbookCover';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  whatsappNumber: string;
  onClose: () => void;
  onRemoveItem: (ebookId: string) => void;
  onClearCart: () => void;
  onBrowseStore: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  whatsappNumber,
  onClose,
  onRemoveItem,
  onClearCart,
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

  const totals = calculateCartTotals(items);
  const checkoutUrl = buildWhatsAppCartOrderUrl(whatsappNumber, items);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[#0F1B30] border-l border-slate-700 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
            <h2
              id="cart-drawer-heading"
              className="text-base font-bold text-white"
            >
              Shopping Cart ({totals.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <ShoppingCart
                className="w-10 h-10 text-slate-500 mb-3"
                aria-hidden="true"
              />
              <p className="text-base font-bold text-white">
                Your shopping cart is empty
              </p>
              <p className="mt-1.5 text-sm text-slate-400">
                Add ebooks to your cart to place a combined order via WhatsApp.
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
              {items.map(({ ebook }) => (
                <li
                  key={ebook.id}
                  className="flex gap-3.5 p-3.5 rounded-lg bg-[#17243A] border border-slate-700/80"
                >
                  <div className="w-16 shrink-0">
                    <EbookCover ebook={ebook} size="thumb" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      {ebook.category}
                    </p>
                    <p className="text-sm font-bold text-white leading-snug">
                      {ebook.title}
                    </p>
                    <p className="mt-1 text-sm font-bold text-white tabular-nums">
                      {formatINR(ebook.sellingPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(ebook.id)}
                    aria-label={`Remove ${ebook.title} from cart`}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-[#0B1220] shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-700 bg-[#0B1220] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-300">
                <span>Subtotal</span>
                <span className="font-bold text-white tabular-nums">
                  {formatINR(totals.subtotal)}
                </span>
              </div>
              {totals.totalSavings > 0 && (
                <div className="flex items-center justify-between text-[#60A5FA]">
                  <span>Total Savings</span>
                  <span className="font-bold tabular-nums">
                    −{formatINR(totals.totalSavings)}
                  </span>
                </div>
              )}
              <p className="text-xs text-slate-400">
                Instant PDF delivery after WhatsApp payment confirmation.
              </p>
            </div>

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Order via WhatsApp — {formatINR(totals.subtotal)}
            </a>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full py-2 text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
