import React, { useState } from 'react';
import {
  ArrowRight,
  BookCheck,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Compass,
  Headphones,
  IndianRupee,
  Landmark,
  Layers,
  MessageCircle,
} from 'lucide-react';
import type {
  CategoryName,
  Ebook,
  Review,
  ReviewSubmission,
  SiteContent,
} from '../types';
import { FAQ_ITEMS } from '../data/faqAndPolicies';
import { EbookCard } from '../components/EbookCard';
import { ReviewsSection } from '../components/ReviewsSection';

const HERO_IMAGE = '/src/assets/images/hero_digital_bookstore_1795873383394.jpg';

interface HomePageProps {
  ebooks: Ebook[];
  siteContent: SiteContent;
  reviews: Review[];
  wishlistIds: Set<string>;
  cartIds: Set<string>;
  onExploreEbooks: () => void;
  onSelectCategory: (category: CategoryName) => void;
  onOpenDetail: (slug: string) => void;
  onPreviewPdf: (ebook: Ebook) => void;
  onToggleWishlist: (ebookId: string) => void;
  onAddToCart: (ebook: Ebook) => void;
  onSubmitReview: (payload: ReviewSubmission) => Promise<void>;
}

const CATEGORY_CARDS: {
  name: CategoryName;
  description: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    name: 'Self-help',
    description: 'Clarity, habits, and grounded daily frameworks.',
    icon: Compass,
  },
  {
    name: 'Business',
    description: 'Lean operations, workflows, and practical strategy.',
    icon: Briefcase,
  },
  {
    name: 'Finance',
    description: 'Personal wealth, budgeting, and disciplined saving.',
    icon: Landmark,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Carefully selected ebooks',
    description:
      'Every edition is chosen for clarity, practical structure, and lasting usefulness rather than filler pages.',
    icon: BookCheck,
  },
  {
    title: 'Affordable knowledge',
    description:
      'Transparent Indian Rupee pricing makes high-value learning accessible to students and professionals alike.',
    icon: IndianRupee,
  },
  {
    title: 'Easy browsing',
    description:
      'Search by title or topic, filter by category and price, and read real PDF previews before you decide.',
    icon: Layers,
  },
  {
    title: 'Convenient purchasing',
    description:
      'Order single ebooks or your full cart directly via WhatsApp with familiar UPI and Indian payment methods.',
    icon: MessageCircle,
  },
  {
    title: 'Customer support',
    description:
      'Responsive human assistance for payment confirmations, file delivery, and re-downloads whenever needed.',
    icon: Headphones,
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  ebooks,
  siteContent,
  reviews,
  wishlistIds,
  cartIds,
  onExploreEbooks,
  onSelectCategory,
  onOpenDetail,
  onPreviewPdf,
  onToggleWishlist,
  onAddToCart,
  onSubmitReview,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const featuredEbooks = ebooks.filter((b) => b.featured);
  const bestsellerEbooks = ebooks.filter((b) => b.bestseller);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. HERO SECTION */}
      <section className="py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#60A5FA]">
              Grow with every page.
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight text-balance">
              Knowledge made simple.
            </h1>
            <p className="mt-5 text-base sm:text-lg font-normal text-slate-300 leading-relaxed max-w-xl">
              Discover ebooks that help you learn, grow and achieve more.
              Quality knowledge, made accessible.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreEbooks}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm sm:text-base font-bold text-white whitespace-nowrap cursor-pointer"
              >
                Explore Ebooks
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden bg-[#17243A] border border-slate-700/80">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Digital reading tablet beside dark navy cloth-bound books on a charcoal desk"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-10 bg-[#17243A]">
                  <p className="text-lg font-bold text-slate-300">
                    BooksMadeSimple Digital Library
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section
        id="categories"
        aria-labelledby="categories-heading"
        className="py-14 border-t border-slate-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              Browse by Category
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Explore focused digital collections designed for practical growth.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            const count = ebooks.filter((b) => b.category === cat.name).length;

            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onSelectCategory(cat.name)}
                className="text-left rounded-xl bg-[#17243A] border border-slate-700/70 hover:border-[#2563EB] p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#0B1220] border border-slate-700 inline-flex items-center justify-center text-[#2563EB]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs font-bold text-[#60A5FA]">
                  <span className="tabular-nums">
                    {count} {count === 1 ? 'Ebook' : 'Ebooks'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED EBOOKS */}
      <section
        id="featured"
        aria-labelledby="featured-heading"
        className="py-16 border-t border-slate-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="featured-heading"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              Featured Ebooks
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Selected titles curated to help you start reading with clarity.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreEbooks}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#60A5FA] hover:text-white self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            View All Ebooks
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEbooks.map((ebook) => (
            <EbookCard
              key={ebook.id}
              ebook={ebook}
              whatsappNumber={siteContent.whatsappNumber}
              isWishlisted={wishlistIds.has(ebook.id)}
              isInCart={cartIds.has(ebook.id)}
              onOpenDetail={onOpenDetail}
              onPreviewPdf={onPreviewPdf}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* 4. BESTSELLERS (Strictly genuinely designated items, no fabricated sales stats) */}
      <section
        id="bestsellers"
        aria-labelledby="bestsellers-heading"
        className="py-16 border-t border-slate-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="bestsellers-heading"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              Bestsellers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Designated bestseller editions from the BooksMadeSimple catalogue.
            </p>
          </div>
        </div>

        {bestsellerEbooks.length === 0 ? (
          <div className="mt-8 rounded-xl bg-[#17243A] border border-slate-700/70 p-8 text-center text-sm text-slate-400">
            No ebooks are currently designated as bestsellers.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestsellerEbooks.map((ebook) => (
              <EbookCard
                key={ebook.id}
                ebook={ebook}
                whatsappNumber={siteContent.whatsappNumber}
                isWishlisted={wishlistIds.has(ebook.id)}
                isInCart={cartIds.has(ebook.id)}
                onOpenDetail={onOpenDetail}
                onPreviewPdf={onPreviewPdf}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* 5. WHY CHOOSE BOOKSMADESIMPLE? */}
      <section
        aria-labelledby="why-choose-heading"
        className="py-16 border-t border-slate-800/80"
      >
        <div className="max-w-2xl">
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-3xl font-bold text-white"
          >
            Why choose BooksMadeSimple?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            A straightforward digital bookstore built around reader trust and
            everyday clarity.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-[#17243A] border border-slate-700/70 p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0B1220] border border-slate-700 inline-flex items-center justify-center text-[#2563EB]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. ABOUT US (Editable Content) */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-16 border-t border-slate-800/80"
      >
        <div className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                About Us
              </p>
              <h2
                id="about-heading"
                className="mt-2 text-2xl sm:text-3xl font-bold text-white leading-tight text-balance"
              >
                {siteContent.aboutHeading}
              </h2>
              <p className="mt-4 text-sm font-medium text-slate-300 leading-relaxed">
                {siteContent.aboutMission}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {siteContent.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS */}
      <ReviewsSection
        reviews={reviews}
        ebooks={ebooks}
        onSubmitReview={onSubmitReview}
      />

      {/* 8. FAQ SECTION */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="py-16 border-t border-slate-800/80"
      >
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-white"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Clear answers about ordering, PDF previews, payment methods,
            delivery, and support.
          </p>
        </div>

        <div className="mt-8 divide-y divide-slate-800 rounded-xl bg-[#17243A] border border-slate-700/70 overflow-hidden">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-[#1C2C46] cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp
                        className="w-5 h-5 text-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="w-5 h-5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="px-5 sm:px-6 pb-5 text-sm text-slate-300 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
