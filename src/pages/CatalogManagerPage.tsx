import React, { useState } from 'react';
import { ArrowLeft, Plus, Save, Trash2 } from 'lucide-react';
import {
  CATEGORIES,
  type CategoryName,
  type Ebook,
  type SiteContent,
} from '../types';
import { formatINR } from '../utils/storeLogic';

interface CatalogManagerPageProps {
  ebooks: Ebook[];
  siteContent: SiteContent;
  onBackHome: () => void;
  onCreateEbook: (payload: {
    title: string;
    subtitle: string;
    author: string;
    category: CategoryName;
    shortDescription: string;
    originalPrice: number;
    sellingPrice: number;
    keywords: string;
    pages: number;
    featured: boolean;
    bestseller: boolean;
  }) => Promise<void>;
  onUpdateEbookFlags: (
    id: string,
    patch: Partial<Pick<Ebook, 'featured' | 'bestseller'>>
  ) => Promise<void>;
  onDeleteEbook: (id: string) => Promise<void>;
  onUpdateSiteContent: (patch: Partial<SiteContent>) => Promise<void>;
}

export const CatalogManagerPage: React.FC<CatalogManagerPageProps> = ({
  ebooks,
  siteContent,
  onBackHome,
  onCreateEbook,
  onUpdateEbookFlags,
  onDeleteEbook,
  onUpdateSiteContent,
}) => {
  // Editable About Us & Contact Settings
  const [aboutHeading, setAboutHeading] = useState(siteContent.aboutHeading);
  const [aboutMission, setAboutMission] = useState(siteContent.aboutMission);
  const [aboutBody, setAboutBody] = useState(
    siteContent.aboutParagraphs.join('\n\n')
  );
  const [whatsappNumber, setWhatsappNumber] = useState(
    siteContent.whatsappNumber
  );
  const [supportEmail, setSupportEmail] = useState(siteContent.supportEmail);
  const [siteStatus, setSiteStatus] = useState<string | null>(null);

  // Add New Ebook Form
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<CategoryName>('Self-help');
  const [shortDescription, setShortDescription] = useState('');
  const [originalPrice, setOriginalPrice] = useState('299');
  const [sellingPrice, setSellingPrice] = useState('199');
  const [keywords, setKeywords] = useState('');
  const [pages, setPages] = useState('140');
  const [featured, setFeatured] = useState(false);
  const [bestseller, setBestseller] = useState(false);
  const [bookStatus, setBookStatus] = useState<string | null>(null);
  const [bookError, setBookError] = useState<string | null>(null);

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setSiteStatus(null);
    const paragraphs = aboutBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    await onUpdateSiteContent({
      aboutHeading,
      aboutMission,
      aboutParagraphs: paragraphs,
      whatsappNumber,
      supportEmail,
    });
    setSiteStatus('Store content and About Us updated.');
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookError(null);
    setBookStatus(null);

    const sellNum = Number(sellingPrice);
    const origNum = Number(originalPrice || sellingPrice);

    if (title.trim().length < 2) {
      setBookError('Enter an ebook title (at least 2 characters).');
      return;
    }
    if (shortDescription.trim().length < 10) {
      setBookError('Enter a short description (at least 10 characters).');
      return;
    }
    if (!Number.isFinite(sellNum) || sellNum <= 0) {
      setBookError('Enter a valid selling price in ₹.');
      return;
    }

    try {
      await onCreateEbook({
        title: title.trim(),
        subtitle: subtitle.trim(),
        author: author.trim(),
        category,
        shortDescription: shortDescription.trim(),
        originalPrice: origNum >= sellNum ? origNum : sellNum,
        sellingPrice: sellNum,
        keywords,
        pages: Number(pages) || 120,
        featured,
        bestseller,
      });
      setTitle('');
      setSubtitle('');
      setAuthor('');
      setShortDescription('');
      setKeywords('');
      setFeatured(false);
      setBestseller(false);
      setBookStatus('New ebook added to the BooksMadeSimple catalogue.');
    } catch (err) {
      setBookError(
        err instanceof Error ? err.message : 'Unable to add ebook.'
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="pb-6 border-b border-slate-800">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Storefront
        </button>
        <h1 className="mt-4 text-3xl font-bold text-white">Store Manager</h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage your ebook catalogue, designate featured or bestselling
          editions, and edit your About Us content and WhatsApp order number.
        </p>
      </div>

      {/* Section 1: Editable About Us & Store Settings */}
      <form
        onSubmit={handleSaveSite}
        className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-white">
            Editable About Us & Contact Settings
          </h2>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-bold text-white cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Save Content
          </button>
        </div>

        {siteStatus && (
          <p
            role="status"
            className="rounded-lg bg-[#0B1220] border border-[#2563EB] px-4 py-2 text-xs font-bold text-slate-100"
          >
            {siteStatus}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="mgr-whatsapp"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              WhatsApp Order Number (with country code)
            </label>
            <input
              id="mgr-whatsapp"
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="mgr-email"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Support Email
            </label>
            <input
              id="mgr-email"
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="mgr-about-heading"
            className="block text-xs font-bold text-slate-300 mb-1"
          >
            About Us Heading
          </label>
          <input
            id="mgr-about-heading"
            type="text"
            value={aboutHeading}
            onChange={(e) => setAboutHeading(e.target.value)}
            className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label
            htmlFor="mgr-about-mission"
            className="block text-xs font-bold text-slate-300 mb-1"
          >
            About Us Mission Statement
          </label>
          <input
            id="mgr-about-mission"
            type="text"
            value={aboutMission}
            onChange={(e) => setAboutMission(e.target.value)}
            className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label
            htmlFor="mgr-about-body"
            className="block text-xs font-bold text-slate-300 mb-1"
          >
            About Us Paragraphs (separate paragraphs with a blank line)
          </label>
          <textarea
            id="mgr-about-body"
            rows={5}
            value={aboutBody}
            onChange={(e) => setAboutBody(e.target.value)}
            className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white leading-relaxed"
          />
        </div>
      </form>

      {/* Section 2: Add New Ebook */}
      <form
        onSubmit={handleAddBook}
        className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-white">Add Ebook to Catalogue</h2>

        {bookError && (
          <p
            role="alert"
            className="rounded-lg bg-red-950/60 border border-red-500/60 px-4 py-2 text-xs font-bold text-red-200"
          >
            {bookError}
          </p>
        )}

        {bookStatus && (
          <p
            role="status"
            className="rounded-lg bg-[#0B1220] border border-[#2563EB] px-4 py-2 text-xs font-bold text-slate-100"
          >
            {bookStatus}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="new-book-title"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Title
            </label>
            <input
              id="new-book-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ebook title"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="new-book-author"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Author
            </label>
            <input
              id="new-book-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author name"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="new-book-category"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Category
            </label>
            <select
              id="new-book-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryName)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="new-book-orig-price"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Original Price (₹)
            </label>
            <input
              id="new-book-orig-price"
              type="number"
              min="1"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white tabular-nums"
            />
          </div>

          <div>
            <label
              htmlFor="new-book-sell-price"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Selling Price (₹)
            </label>
            <input
              id="new-book-sell-price"
              type="number"
              min="1"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white tabular-nums"
            />
          </div>

          <div>
            <label
              htmlFor="new-book-pages"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Page Count
            </label>
            <input
              id="new-book-pages"
              type="number"
              min="20"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="new-book-subtitle"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Subtitle
            </label>
            <input
              id="new-book-subtitle"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Concise subtitle"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label
              htmlFor="new-book-keywords"
              className="block text-xs font-bold text-slate-300 mb-1"
            >
              Keywords (comma-separated)
            </label>
            <input
              id="new-book-keywords"
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. budgeting, investing, savings"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="new-book-desc"
            className="block text-xs font-bold text-slate-300 mb-1"
          >
            Short Description
          </label>
          <textarea
            id="new-book-desc"
            rows={2}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Brief summary displayed on product cards..."
            className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-6 text-sm text-slate-200">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#2563EB]"
              />
              Featured Ebook
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={bestseller}
                onChange={(e) => setBestseller(e.target.checked)}
                className="w-4 h-4 accent-[#2563EB]"
              />
              Designate as Bestseller
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Ebook
          </button>
        </div>
      </form>

      {/* Section 3: Existing Catalogue Table */}
      <div className="rounded-xl bg-[#17243A] border border-slate-700/70 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-700/70 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            Catalogue Inventory ({ebooks.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0F1B30] text-xs font-bold text-slate-400 uppercase">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3">Bestseller</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {ebooks.map((book) => (
                <tr key={book.id} className="hover:bg-[#0B1220]/40">
                  <td className="px-6 py-4 font-bold text-white">
                    {book.title}
                  </td>
                  <td className="px-4 py-4 text-slate-300">{book.category}</td>
                  <td className="px-4 py-4 text-white tabular-nums">
                    {formatINR(book.sellingPrice)}
                    {book.originalPrice > book.sellingPrice && (
                      <span className="ml-2 text-xs text-slate-400 line-through">
                        {formatINR(book.originalPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateEbookFlags(book.id, {
                          featured: !book.featured,
                        })
                      }
                      className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                        book.featured
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#0B1220] border border-slate-700 text-slate-400'
                      }`}
                    >
                      {book.featured ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateEbookFlags(book.id, {
                          bestseller: !book.bestseller,
                        })
                      }
                      className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                        book.bestseller
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#0B1220] border border-slate-700 text-slate-400'
                      }`}
                    >
                      {book.bestseller ? 'Bestseller' : 'Regular'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteEbook(book.id)}
                      aria-label={`Delete ${book.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-red-400 hover:bg-[#0B1220] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
