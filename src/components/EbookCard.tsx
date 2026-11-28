import React from 'react';
import { FileText, Heart, MessageCircle, ShoppingCart } from 'lucide-react';
import type { Ebook } from '../types';
import {
  buildWhatsAppSingleOrderUrl,
  calculateDiscountPercent,
  formatINR,
  hasDiscount,
} from '../utils/storeLogic';
import { EbookCover } from './EbookCover';

interface EbookCardProps {
  ebook: Ebook;
  whatsappNumber: string;
  isWishlisted: boolean;
  isInCart: boolean;
  onOpenDetail: (slug: string) => void;
  onPreviewPdf: (ebook: Ebook) => void;
  onToggleWishlist: (ebookId: string) => void;
  onAddToCart: (ebook: Ebook) => void;
}

export const EbookCard: React.FC<EbookCardProps> = ({
  ebook,
  whatsappNumber,
  isWishlisted,
  isInCart,
  onOpenDetail,
  onPreviewPdf,
  onToggleWishlist,
  onAddToCart,
}) => {
  const discounted = hasDiscount(ebook.originalPrice, ebook.sellingPrice);
  const discountPct = calculateDiscountPercent(
    ebook.originalPrice,
    ebook.sellingPrice
  );
  const whatsappUrl = buildWhatsAppSingleOrderUrl(whatsappNumber, ebook);

  return (
    <article
      data-testid={`ebook-card-${ebook.slug}`}
      className="flex flex-col h-full rounded-xl bg-[#17243A] border border-slate-700/70 p-4 sm:p-5"
    >
      {/* Cover Image with Wishlist Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => onOpenDetail(ebook.slug)}
          aria-label={`View details for ${ebook.title}`}
          className="block w-full text-left cursor-pointer rounded-lg"
        >
          <EbookCover ebook={ebook} size="card" />
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(ebook.id)}
          aria-label={
            isWishlisted
              ? `Remove ${ebook.title} from wishlist`
              : `Add ${ebook.title} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-2.5 right-2.5 w-9 h-9 inline-flex items-center justify-center rounded-lg border cursor-pointer ${
            isWishlisted
              ? 'bg-[#2563EB] border-[#2563EB] text-white'
              : 'bg-[#0B1220]/85 border-slate-700 text-slate-200 hover:text-white hover:border-slate-500'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Unboxed Quiet Metadata Line */}
      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-400">
        <span>{ebook.category}</span>
        {ebook.bestseller && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#60A5FA]">Bestseller</span>
          </>
        )}
      </div>

      {/* Ebook Title */}
      <h3 className="mt-1.5 text-lg font-bold text-white leading-snug">
        <button
          type="button"
          onClick={() => onOpenDetail(ebook.slug)}
          className="text-left hover:text-[#60A5FA] cursor-pointer"
        >
          {ebook.title}
        </button>
      </h3>

      {/* Short Description */}
      <p className="mt-2 text-sm font-normal text-slate-300 leading-relaxed line-clamp-2 flex-1">
        {ebook.shortDescription}
      </p>

      {/* Price Row (Indian Rupees ₹) */}
      <div className="mt-4 pt-4 border-t border-slate-700/70 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <span className="text-xl font-bold text-white tabular-nums">
            {formatINR(ebook.sellingPrice)}
          </span>
          {discounted && (
            <span className="text-sm font-medium text-slate-400 line-through tabular-nums">
              {formatINR(ebook.originalPrice)}
            </span>
          )}
        </div>

        {discounted && (
          <span
            data-testid={`discount-badge-${ebook.slug}`}
            className="px-2 py-0.5 rounded bg-[#2563EB]/20 border border-[#2563EB]/50 text-xs font-bold text-[#93C5FD] tabular-nums whitespace-nowrap shrink-0"
          >
            {discountPct}% OFF
          </span>
        )}
      </div>

      {/* Action Buttons: Preview PDF + Add to Cart + Buy via WhatsApp */}
      <div className="mt-4 flex flex-col gap-2.5">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onPreviewPdf(ebook)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#0B1220] border border-slate-600/80 text-xs font-bold text-slate-100 hover:border-[#2563EB] hover:text-white whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            Preview PDF
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(ebook)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer ${
              isInCart
                ? 'bg-slate-800 border-slate-500 text-white'
                : 'bg-[#0B1220] border-slate-600/80 text-slate-100 hover:border-[#2563EB] hover:text-white'
            }`}
          >
            <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
            {isInCart ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          Buy via WhatsApp
        </a>
      </div>
    </article>
  );
};
