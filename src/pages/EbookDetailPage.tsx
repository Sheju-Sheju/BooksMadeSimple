import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  FileText,
  Globe,
  Heart,
  MessageCircle,
  ShoppingCart,
} from 'lucide-react';
import type { CategoryName, Ebook, Review, ReviewSubmission } from '../types';
import {
  buildWhatsAppSingleOrderUrl,
  calculateDiscountPercent,
  formatINR,
  hasDiscount,
} from '../utils/storeLogic';
import { EbookCover } from '../components/EbookCover';
import { EbookCard } from '../components/EbookCard';
import { ReviewsSection } from '../components/ReviewsSection';

interface EbookDetailPageProps {
  ebook: Ebook;
  allEbooks: Ebook[];
  reviews: Review[];
  whatsappNumber: string;
  wishlistIds: Set<string>;
  cartIds: Set<string>;
  onBackToStore: () => void;
  onSelectCategory: (category: CategoryName) => void;
  onOpenDetail: (slug: string) => void;
  onPreviewPdf: (ebook: Ebook) => void;
  onToggleWishlist: (ebookId: string) => void;
  onAddToCart: (ebook: Ebook) => void;
  onSubmitReview: (payload: ReviewSubmission) => Promise<void>;
}

export const EbookDetailPage: React.FC<EbookDetailPageProps> = ({
  ebook,
  allEbooks,
  reviews,
  whatsappNumber,
  wishlistIds,
  cartIds,
  onBackToStore,
  onSelectCategory,
  onOpenDetail,
  onPreviewPdf,
  onToggleWishlist,
  onAddToCart,
  onSubmitReview,
}) => {
  const discounted = hasDiscount(ebook.originalPrice, ebook.sellingPrice);
  const discountPct = calculateDiscountPercent(
    ebook.originalPrice,
    ebook.sellingPrice
  );
  const savings = discounted ? ebook.originalPrice - ebook.sellingPrice : 0;
  const whatsappUrl = buildWhatsAppSingleOrderUrl(whatsappNumber, ebook);
  const isWishlisted = wishlistIds.has(ebook.id);
  const isInCart = cartIds.has(ebook.id);

  const bookReviews = reviews.filter((r) => r.ebookId === ebook.id);
  const relatedEbooks = allEbooks
    .filter((b) => b.id !== ebook.id)
    .sort((a, b) => {
      const aSame = a.category === ebook.category ? 0 : 1;
      const bSame = b.category === ebook.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-slate-400">
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-1.5 font-bold text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Ebooks
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onSelectCategory(ebook.category)}
          className="hover:text-white cursor-pointer"
        >
          {ebook.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-200 truncate">{ebook.title}</span>
      </nav>

      {/* Main Product Detail Split: Cover Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Book Cover Showcase */}
        <div className="lg:col-span-5">
          <div className="max-w-md mx-auto lg:mx-0">
            <EbookCover ebook={ebook} size="detail" />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-7 rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>{ebook.category}</span>
            {ebook.bestseller && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#60A5FA]">Bestseller</span>
              </>
            )}
            {ebook.featured && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-slate-200">Featured</span>
              </>
            )}
          </div>

          <h1 className="mt-2 text-2xl sm:text-4xl font-bold text-white leading-tight text-balance">
            {ebook.title}
          </h1>
          <p className="mt-2 text-base font-medium text-slate-300">
            {ebook.subtitle}
          </p>
          <p className="mt-3 text-sm text-slate-400">
            By <span className="font-bold text-slate-200">{ebook.author}</span>
          </p>

          {/* Price Block */}
          <div className="mt-6 py-5 border-y border-slate-700/80 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-white tabular-nums">
              {formatINR(ebook.sellingPrice)}
            </span>
            {discounted && (
              <>
                <span className="text-lg font-medium text-slate-400 line-through tabular-nums">
                  {formatINR(ebook.originalPrice)}
                </span>
                <span className="px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/50 text-xs font-bold text-[#93C5FD] tabular-nums">
                  {discountPct}% OFF · Save {formatINR(savings)}
                </span>
              </>
            )}
          </div>

          {/* Primary Purchase & Preview Actions */}
          <div className="mt-6 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-base font-bold text-white"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              Buy via WhatsApp — {formatINR(ebook.sellingPrice)}
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onPreviewPdf(ebook)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B1220] border border-slate-600 text-sm font-bold text-white hover:border-[#2563EB] cursor-pointer"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                Preview PDF
              </button>

              <button
                type="button"
                onClick={() => onAddToCart(ebook)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B1220] border border-slate-600 text-sm font-bold text-white hover:border-[#2563EB] cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
                {isInCart ? 'In Cart' : 'Add to Cart'}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(ebook.id)}
                aria-pressed={isWishlisted}
                className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border text-sm font-bold cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#2563EB]/20 border-[#2563EB] text-white'
                    : 'bg-[#0B1220] border-slate-600 text-slate-200 hover:border-[#2563EB] hover:text-white'
                }`}
              >
                <Heart
                  className="w-4 h-4 shrink-0"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isWishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>
          </div>

          {/* Edition Specifications */}
          <dl className="mt-7 pt-6 border-t border-slate-700/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                Length
              </dt>
              <dd className="mt-1 font-bold text-white tabular-nums">
                {ebook.pages} pages
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                Language
              </dt>
              <dd className="mt-1 font-bold text-white">{ebook.language}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                Format
              </dt>
              <dd className="mt-1 font-bold text-white">{ebook.format}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Overview, Key Takeaways & Table of Contents */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <section className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">About this Ebook</h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {ebook.fullDescription.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">What You Will Learn</h2>
            <ul className="mt-4 space-y-3">
              {ebook.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                >
                  <Check
                    className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-5 rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Table of Contents</h2>
          <ol className="mt-4 divide-y divide-slate-700/60">
            {ebook.tableOfContents.map((chapter, idx) => (
              <li
                key={chapter}
                className="py-3 flex items-start gap-3 text-sm text-slate-200"
              >
                <span className="text-xs font-bold text-[#60A5FA] tabular-nums mt-0.5">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{chapter}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 pt-5 border-t border-slate-700/70">
            <button
              type="button"
              onClick={() => onPreviewPdf(ebook)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1220] border border-slate-600 text-sm font-bold text-white hover:border-[#2563EB] cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Read Sample Preview PDF
            </button>
          </div>
        </aside>
      </div>

      {/* Genuine Reader Reviews for this Ebook */}
      <div className="mt-12">
        <ReviewsSection
          reviews={bookReviews}
          ebooks={allEbooks}
          preselectedEbookId={ebook.id}
          heading={`Reader Reviews for ${ebook.title}`}
          onSubmitReview={onSubmitReview}
        />
      </div>

      {/* Related Ebooks */}
      {relatedEbooks.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-800/80">
          <h2 className="text-2xl font-bold text-white">More Ebooks to Explore</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedEbooks.map((rel) => (
              <EbookCard
                key={rel.id}
                ebook={rel}
                whatsappNumber={whatsappNumber}
                isWishlisted={wishlistIds.has(rel.id)}
                isInCart={cartIds.has(rel.id)}
                onOpenDetail={onOpenDetail}
                onPreviewPdf={onPreviewPdf}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
