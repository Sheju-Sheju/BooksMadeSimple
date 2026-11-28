import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type NavTarget =
  | 'home'
  | 'ebooks'
  | 'categories'
  | 'bestsellers'
  | 'about'
  | 'contact';

interface NavbarProps {
  activePage: string;
  wishlistCount: number;
  cartCount: number;
  onNavigate: (target: NavTarget) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS: { id: NavTarget; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'ebooks', label: 'All Ebooks' },
  { id: 'categories', label: 'Categories' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  wishlistCount,
  cartCount,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: NavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1220]/95 border-b border-slate-800/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="BooksMadeSimple Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-[#2563EB]"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.id === 'home' && activePage === 'home') ||
              (link.id === 'ebooks' && activePage === 'ebooks') ||
              (link.id === 'contact' && activePage === 'contact');

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-white border-[#2563EB] font-bold'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist, Shopping Cart + Mobile Menu Toggle */}
        <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search ebooks"
            className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            className="relative w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span
                data-testid="wishlist-badge"
                className="absolute top-0 right-0 min-w-[17px] h-[17px] px-1 inline-flex items-center justify-center rounded bg-[#2563EB] text-[10px] font-bold text-white tabular-nums leading-none"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            <ShoppingCart className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                data-testid="cart-badge"
                className="absolute top-0 right-0 min-w-[17px] h-[17px] px-1 inline-flex items-center justify-center rounded bg-[#2563EB] text-[10px] font-bold text-white tabular-nums leading-none"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-[#17243A] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-slate-800 bg-[#0F1A2E] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="w-full text-left px-3 py-3 rounded-lg text-sm font-bold text-slate-200 hover:bg-[#17243A] hover:text-white cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
