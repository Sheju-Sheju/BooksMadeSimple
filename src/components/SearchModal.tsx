import React, { useEffect, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Ebook } from '../types';
import { filterAndSortEbooks, formatINR } from '../utils/storeLogic';

interface SearchModalProps {
  open: boolean;
  ebooks: Ebook[];
  onClose: () => void;
  onSelectEbook: (slug: string) => void;
  onSubmitSearchToStore: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  ebooks,
  onClose,
  onSelectEbook,
  onSubmitSearchToStore,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const matches = filterAndSortEbooks(ebooks, {
    query,
    category: 'All',
    priceRange: 'all',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'newest',
  }).slice(0, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearchToStore(query.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search ebooks"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-20 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-[#17243A] border border-slate-700 overflow-hidden">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-700 bg-[#0F1B30]"
        >
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <label htmlFor="quick-search-input" className="sr-only">
            Search ebooks by title or keyword
          </label>
          <input
            id="quick-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ebooks by title, topic, or keyword..."
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </form>

        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {matches.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              No ebooks matched "{query}". Try another title or keyword.
            </p>
          ) : (
            <ul className="divide-y divide-slate-700/70">
              {matches.map((book) => (
                <li key={book.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectEbook(book.slug);
                      onClose();
                    }}
                    className="w-full py-3 px-2 flex items-center justify-between gap-4 text-left hover:bg-[#0B1220]/70 rounded-lg cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        {book.category} · {book.author}
                      </p>
                      <p className="text-sm font-bold text-white truncate">
                        {book.title}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#60A5FA] tabular-nums shrink-0">
                      {formatINR(book.sellingPrice)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 pt-3 border-t border-slate-700/80 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onSubmitSearchToStore(query.trim());
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#60A5FA] hover:text-white cursor-pointer"
            >
              View full catalogue
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
