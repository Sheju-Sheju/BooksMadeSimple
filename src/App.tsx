import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  BootstrapPayload,
  CartItem,
  CatalogFilters,
  CategoryName,
  ContactSubmission,
  Ebook,
  Review,
  ReviewSubmission,
  SiteContent,
} from './types';
import type { PolicyKey } from './data/faqAndPolicies';
import { Navbar, type NavTarget } from './components/Navbar';
import { Footer } from './components/Footer';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { StorePage } from './pages/StorePage';
import { EbookDetailPage } from './pages/EbookDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { CatalogManagerPage } from './pages/CatalogManagerPage';

type RouteState =
  | { view: 'home' }
  | { view: 'ebooks' }
  | { view: 'detail'; slug: string }
  | { view: 'contact' }
  | { view: 'policy'; policy: PolicyKey }
  | { view: 'manage' };

const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  category: 'All',
  priceRange: 'all',
  featuredOnly: false,
  bestsellerOnly: false,
  sortBy: 'newest',
};

const WISHLIST_STORAGE_KEY = 'booksmadesimple_wishlist_v1';
const CART_STORAGE_KEY = 'booksmadesimple_cart_v1';

function parseRoute(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/ebooks') return { view: 'ebooks' };
  if (clean.startsWith('/ebook/')) {
    const slug = decodeURIComponent(clean.slice('/ebook/'.length));
    if (slug) return { view: 'detail', slug };
  }
  if (clean === '/contact') return { view: 'contact' };
  if (clean === '/privacy-policy') return { view: 'policy', policy: 'privacy' };
  if (clean === '/terms-and-conditions') return { view: 'policy', policy: 'terms' };
  if (clean === '/refund-policy') return { view: 'policy', policy: 'refund' };
  if (clean === '/manage') return { view: 'manage' };
  return { view: 'home' };
}

function routeToPath(route: RouteState): string {
  switch (route.view) {
    case 'ebooks':
      return '/ebooks';
    case 'detail':
      return `/ebook/${encodeURIComponent(route.slug)}`;
    case 'contact':
      return '/contact';
    case 'policy':
      if (route.policy === 'privacy') return '/privacy-policy';
      if (route.policy === 'terms') return '/terms-and-conditions';
      return '/refund-policy';
    case 'manage':
      return '/manage';
    case 'home':
    default:
      return '/';
  }
}

function readStoredIds(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRoute(window.location.pathname)
  );
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [wishlistIdsList, setWishlistIdsList] = useState<string[]>(() =>
    readStoredIds(WISHLIST_STORAGE_KEY)
  );
  const [cartIdsList, setCartIdsList] = useState<string[]>(() =>
    readStoredIds(CART_STORAGE_KEY)
  );

  const [previewEbook, setPreviewEbook] = useState<Ebook | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const fetchBootstrap = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError(null);
      const res = await fetch('/api/bootstrap');
      if (!res.ok) {
        throw new Error('Could not load store catalogue.');
      }
      const data: BootstrapPayload = await res.json();
      setEbooks(data.ebooks);
      setSiteContent(data.siteContent);
      setReviews(data.reviews);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Unable to load BooksMadeSimple right now.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBootstrap();
  }, [fetchBootstrap]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIdsList)
      );
    } catch {
      // ignore storage quota failures
    }
  }, [wishlistIdsList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartIdsList));
    } catch {
      // ignore storage quota failures
    }
  }, [cartIdsList]);

  const navigate = useCallback((nextRoute: RouteState, anchorId?: string) => {
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);

    if (anchorId) {
      window.setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleNavTarget = useCallback(
    (target: NavTarget) => {
      switch (target) {
        case 'home':
          navigate({ view: 'home' });
          break;
        case 'ebooks':
          navigate({ view: 'ebooks' });
          break;
        case 'categories':
          navigate({ view: 'home' }, 'categories');
          break;
        case 'bestsellers':
          navigate({ view: 'home' }, 'bestsellers');
          break;
        case 'about':
          navigate({ view: 'home' }, 'about');
          break;
        case 'contact':
          navigate({ view: 'contact' });
          break;
      }
    },
    [navigate]
  );

  const handleSelectCategory = useCallback(
    (category: CategoryName) => {
      setFilters({ ...DEFAULT_FILTERS, category });
      navigate({ view: 'ebooks' });
    },
    [navigate]
  );

  const handleOpenDetail = useCallback(
    (slug: string) => {
      navigate({ view: 'detail', slug });
    },
    [navigate]
  );

  const handleSubmitSearchToStore = useCallback(
    (query: string) => {
      setFilters({ ...DEFAULT_FILTERS, query });
      navigate({ view: 'ebooks' });
    },
    [navigate]
  );

  const handleToggleWishlist = useCallback((ebookId: string) => {
    setWishlistIdsList((prev) =>
      prev.includes(ebookId)
        ? prev.filter((id) => id !== ebookId)
        : [...prev, ebookId]
    );
  }, []);

  const handleAddToCart = useCallback((ebook: Ebook) => {
    setCartIdsList((prev) =>
      prev.includes(ebook.id) ? prev : [...prev, ebook.id]
    );
    setCartOpen(true);
  }, []);

  const handleRemoveFromCart = useCallback((ebookId: string) => {
    setCartIdsList((prev) => prev.filter((id) => id !== ebookId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartIdsList([]);
  }, []);

  const handleSubmitReview = useCallback(async (payload: ReviewSubmission) => {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Could not submit review.');
    }
    setReviews((prev) => [data.review, ...prev]);
  }, []);

  const handleSubmitContact = useCallback(
    async (payload: ContactSubmission): Promise<string> => {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send message.');
      }
      return data.message;
    },
    []
  );

  const handleCreateEbook = useCallback(
    async (payload: {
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
    }) => {
      const res = await fetch('/api/ebooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not create ebook.');
      }
      setEbooks((prev) => [data.ebook, ...prev]);
    },
    []
  );

  const handleUpdateEbookFlags = useCallback(
    async (
      id: string,
      patch: Partial<Pick<Ebook, 'featured' | 'bestseller'>>
    ) => {
      const res = await fetch(`/api/ebooks/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) return;
      const data = await res.json();
      setEbooks((prev) =>
        prev.map((item) => (item.id === id ? data.ebook : item))
      );
    },
    []
  );

  const handleDeleteEbook = useCallback(async (id: string) => {
    const res = await fetch(`/api/ebooks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) return;
    setEbooks((prev) => prev.filter((item) => item.id !== id));
    setWishlistIdsList((prev) => prev.filter((itemId) => itemId !== id));
    setCartIdsList((prev) => prev.filter((itemId) => itemId !== id));
  }, []);

  const handleUpdateSiteContent = useCallback(
    async (patch: Partial<SiteContent>) => {
      const res = await fetch('/api/site-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) return;
      const data = await res.json();
      setSiteContent(data.siteContent);
    },
    []
  );

  const wishlistSet = useMemo(() => new Set(wishlistIdsList), [wishlistIdsList]);
  const cartSet = useMemo(() => new Set(cartIdsList), [cartIdsList]);

  const wishlistEbooks = useMemo(
    () => ebooks.filter((b) => wishlistSet.has(b.id)),
    [ebooks, wishlistSet]
  );

  const cartItems: CartItem[] = useMemo(
    () =>
      cartIdsList
        .map((id) => ebooks.find((b) => b.id === id))
        .filter((b): b is Ebook => Boolean(b))
        .map((ebook) => ({ ebook, quantity: 1 })),
    [cartIdsList, ebooks]
  );

  const activeDetailEbook = useMemo(() => {
    if (route.view !== 'detail') return null;
    return ebooks.find((b) => b.slug === route.slug) || null;
  }, [route, ebooks]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1220] text-white flex items-center justify-center p-6">
        <p className="text-sm font-bold text-slate-300">
          Loading BooksMadeSimple...
        </p>
      </div>
    );
  }

  if (loadError || !siteContent) {
    return (
      <div className="min-h-screen bg-[#0B1220] text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-xl font-bold text-white">
          Unable to load BooksMadeSimple
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {loadError || 'Please try reloading the catalogue.'}
        </p>
        <button
          type="button"
          onClick={fetchBootstrap}
          className="mt-5 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1220] text-white">
      <Navbar
        activePage={route.view}
        wishlistCount={wishlistEbooks.length}
        cartCount={cartItems.length}
        onNavigate={handleNavTarget}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {route.view === 'home' && (
          <HomePage
            ebooks={ebooks}
            siteContent={siteContent}
            reviews={reviews}
            wishlistIds={wishlistSet}
            cartIds={cartSet}
            onExploreEbooks={() => {
              setFilters(DEFAULT_FILTERS);
              navigate({ view: 'ebooks' });
            }}
            onSelectCategory={handleSelectCategory}
            onOpenDetail={handleOpenDetail}
            onPreviewPdf={(book) => setPreviewEbook(book)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSubmitReview={handleSubmitReview}
          />
        )}

        {route.view === 'ebooks' && (
          <StorePage
            ebooks={ebooks}
            whatsappNumber={siteContent.whatsappNumber}
            filters={filters}
            wishlistIds={wishlistSet}
            cartIds={cartSet}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onOpenDetail={handleOpenDetail}
            onPreviewPdf={(book) => setPreviewEbook(book)}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.view === 'detail' &&
          (activeDetailEbook ? (
            <EbookDetailPage
              ebook={activeDetailEbook}
              allEbooks={ebooks}
              reviews={reviews}
              whatsappNumber={siteContent.whatsappNumber}
              wishlistIds={wishlistSet}
              cartIds={cartSet}
              onBackToStore={() => navigate({ view: 'ebooks' })}
              onSelectCategory={handleSelectCategory}
              onOpenDetail={handleOpenDetail}
              onPreviewPdf={(book) => setPreviewEbook(book)}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onSubmitReview={handleSubmitReview}
            />
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-20 text-center">
              <h1 className="text-2xl font-bold text-white">Ebook Not Found</h1>
              <p className="mt-2 text-sm text-slate-400">
                The requested ebook could not be located in our catalogue.
              </p>
              <button
                type="button"
                onClick={() => navigate({ view: 'ebooks' })}
                className="mt-6 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white cursor-pointer"
              >
                Browse All Ebooks
              </button>
            </div>
          ))}

        {route.view === 'contact' && (
          <ContactPage
            siteContent={siteContent}
            onSubmitContact={handleSubmitContact}
          />
        )}

        {route.view === 'policy' && (
          <PolicyPage
            policyKey={route.policy}
            onBackHome={() => navigate({ view: 'home' })}
          />
        )}

        {route.view === 'manage' && (
          <CatalogManagerPage
            ebooks={ebooks}
            siteContent={siteContent}
            onBackHome={() => navigate({ view: 'home' })}
            onCreateEbook={handleCreateEbook}
            onUpdateEbookFlags={handleUpdateEbookFlags}
            onDeleteEbook={handleDeleteEbook}
            onUpdateSiteContent={handleUpdateSiteContent}
          />
        )}
      </main>

      <Footer
        siteContent={siteContent}
        onNavigateAbout={() => navigate({ view: 'home' }, 'about')}
        onNavigateContact={() => navigate({ view: 'contact' })}
        onNavigatePolicy={(policy) => navigate({ view: 'policy', policy })}
        onNavigateManager={() => navigate({ view: 'manage' })}
      />

      <PdfPreviewModal
        ebook={previewEbook}
        whatsappNumber={siteContent.whatsappNumber}
        onClose={() => setPreviewEbook(null)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        whatsappNumber={siteContent.whatsappNumber}
        onClose={() => setCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onBrowseStore={() => {
          setFilters(DEFAULT_FILTERS);
          navigate({ view: 'ebooks' });
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        ebooks={wishlistEbooks}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onOpenDetail={handleOpenDetail}
        onBrowseStore={() => {
          setFilters(DEFAULT_FILTERS);
          navigate({ view: 'ebooks' });
        }}
      />

      <SearchModal
        open={searchOpen}
        ebooks={ebooks}
        onClose={() => setSearchOpen(false)}
        onSelectEbook={handleOpenDetail}
        onSubmitSearchToStore={handleSubmitSearchToStore}
      />
    </div>
  );
}
