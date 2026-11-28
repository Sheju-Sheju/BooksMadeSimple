import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  CATEGORIES,
  type CatalogFilters,
  type CategoryName,
  type Ebook,
  type PriceFilter,
  type SortOption,
} from '../types';
import { filterAndSortEbooks, paginateItems } from '../utils/storeLogic';
import { EbookCard } from '../components/EbookCard';

interface StorePageProps {
  ebooks: Ebook[];
  whatsappNumber: string;
  filters: CatalogFilters;
  wishlistIds: Set<string>;
  cartIds: Set<string>;
  onChangeFilters: (next: CatalogFilters) => void;
  onResetFilters: () => void;
  onOpenDetail: (slug: string) => void;
  onPreviewPdf: (ebook: Ebook) => void;
  onToggleWishlist: (ebookId: string) => void;
  onAddToCart: (ebook: Ebook) => void;
}

const PAGE_SIZE = 12;

export const StorePage: React.FC<StorePageProps> = ({
  ebooks,
  whatsappNumber,
  filters,
  wishlistIds,
  cartIds,
  onChangeFilters,
  onResetFilters,
  onOpenDetail,
  onPreviewPdf,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [page, setPage] = useState(1);

  const filteredBooks = useMemo(
    () => filterAndSortEbooks(ebooks, filters),
    [ebooks, filters]
  );

  const paginated = useMemo(
    () => paginateItems(filteredBooks, page, PAGE_SIZE),
    [filteredBooks, page]
  );

  const updateFilter = <K extends keyof CatalogFilters>(
    key: K,
    value: CatalogFilters[K]
  ) => {
    setPage(1);
    onChangeFilters({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.category !== 'All' ||
    filters.priceRange !== 'all' ||
    filters.featuredOnly ||
    filters.bestsellerOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <div className="pb-8 border-b border-slate-800">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          All Ebooks
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
          Search by title or keywords, filter by category and price range, and
          preview any edition before ordering via WhatsApp.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 rounded-xl bg-[#17243A] border border-slate-700/70 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="lg:col-span-5 relative">
            <label htmlFor="store-search-input" className="sr-only">
              Search ebooks by title or keywords
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="store-search-input"
              type="search"
              value={filters.query}
              onChange={(e) => updateFilter('query', e.target.value)}
              placeholder="Search by title, author, or keyword..."
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-[#2563EB]"
            />
          </div>

          {/* Price Filter */}
          <div className="lg:col-span-3">
            <label htmlFor="store-price-filter" className="sr-only">
              Filter by price
            </label>
            <select
              id="store-price-filter"
              value={filters.priceRange}
              onChange={(e) =>
                updateFilter('priceRange', e.target.value as PriceFilter)
              }
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-[#2563EB]"
            >
              <option value="all">All Prices (₹)</option>
              <option value="under-200">Under ₹200</option>
              <option value="200-400">₹200 – ₹400</option>
              <option value="above-400">Above ₹400</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="lg:col-span-4">
            <label htmlFor="store-sort-select" className="sr-only">
              Sort ebooks
            </label>
            <select
              id="store-sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                updateFilter('sortBy', e.target.value as SortOption)
              }
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-[#2563EB]"
            >
              <option value="newest">Sort: Newest Additions</option>
              <option value="price-asc">Sort: Price — Low to High</option>
              <option value="price-desc">Sort: Price — High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Segmented Controls + Feature Toggles */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-slate-700/70">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            {(['All', ...CATEGORIES] as (CategoryName | 'All')[]).map((cat) => {
              const active = filters.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFilter('category', cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#0B1220] text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              aria-pressed={filters.featuredOnly}
              onClick={() =>
                updateFilter('featuredOnly', !filters.featuredOnly)
              }
              className={`px-3 py-2 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer ${
                filters.featuredOnly
                  ? 'bg-[#2563EB]/20 border-[#2563EB] text-white'
                  : 'bg-[#0B1220] border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              Featured Only
            </button>

            <button
              type="button"
              aria-pressed={filters.bestsellerOnly}
              onClick={() =>
                updateFilter('bestsellerOnly', !filters.bestsellerOnly)
              }
              className={`px-3 py-2 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer ${
                filters.bestsellerOnly
                  ? 'bg-[#2563EB]/20 border-[#2563EB] text-white'
                  : 'bg-[#0B1220] border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              Bestsellers Only
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  onResetFilters();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
        <p data-testid="store-results-count" className="tabular-nums">
          Showing {paginated.items.length} of {paginated.totalItems}{' '}
          {paginated.totalItems === 1 ? 'ebook' : 'ebooks'}
        </p>
      </div>

      {/* Product Grid or Empty State */}
      {paginated.items.length === 0 ? (
        <div className="mt-6 rounded-xl bg-[#17243A] border border-slate-700/70 p-10 text-center">
          <p className="text-lg font-bold text-white">No matching ebooks found</p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search term or selecting a broader category or
            price filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setPage(1);
              onResetFilters();
            }}
            className="mt-5 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div
          data-testid="store-ebook-grid"
          className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {paginated.items.map((ebook) => (
            <EbookCard
              key={ebook.id}
              ebook={ebook}
              whatsappNumber={whatsappNumber}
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

      {/* Pagination (ready for hundreds of ebooks) */}
      {paginated.totalPages > 1 && (
        <nav
          aria-label="Catalogue pagination"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={paginated.currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-lg bg-[#17243A] border border-slate-700 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <span className="px-3 text-xs font-bold text-slate-300 tabular-nums">
            Page {paginated.currentPage} of {paginated.totalPages}
          </span>
          <button
            type="button"
            disabled={paginated.currentPage >= paginated.totalPages}
            onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
            className="px-4 py-2 rounded-lg bg-[#17243A] border border-slate-700 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
};
