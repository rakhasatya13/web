import { useState } from 'react';
import { Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';
import type { ActivePage } from '../types/store';

interface NavbarProps {
  activePage: ActivePage;
  cartCount: number;
  wishlistCount: number;
  cartBump: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenCart: () => void;
}

export function Navbar({
  activePage,
  cartCount,
  wishlistCount,
  cartBump,
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive
        ? 'text-[#FF7A1A] font-semibold'
        : 'text-slate-600 hover:text-[#0B1220] dark:text-slate-300 dark:hover:text-white'
    }`;

  const activeUnderline = (
    <span
      aria-hidden="true"
      className="animate-nav-underline absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#FF7A1A] to-amber-400"
    />
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0B1220]/88">
      {/* Hairline subtle colorful top bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#FF7A1A] via-sky-500 to-indigo-500 opacity-85"
      />
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#0B1220] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 dark:text-white"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FF7A1A] to-amber-400 shadow-[0_0_0_3px_rgba(255,122,26,0.18)] transition-transform duration-300 group-hover:scale-125"
          />
          <span>{STORE_CONFIG.name}</span>
        </button>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={navLinkClass(activePage === 'home')}
          >
            Beranda
            {activePage === 'home' && activeUnderline}
          </button>
          <button
            type="button"
            onClick={() => handleNav('catalog')}
            className={navLinkClass(activePage === 'catalog' || activePage === 'detail')}
          >
            Katalog
            {(activePage === 'catalog' || activePage === 'detail') && activeUnderline}
          </button>
          <button
            type="button"
            onClick={() => handleNav('wishlist')}
            className={navLinkClass(activePage === 'wishlist')}
          >
            Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
            {activePage === 'wishlist' && activeUnderline}
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'faq')}
            className={navLinkClass(false)}
          >
            FAQ
          </button>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('catalog')}
            aria-label="Cari produk di katalog"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1220] md:hidden dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Search className="h-[19px] w-[19px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="group flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-orange-50 hover:text-[#EA580C] dark:text-slate-300 dark:hover:bg-indigo-500/15 dark:hover:text-amber-300"
          >
            {isDark ? (
              <Sun className="h-[19px] w-[19px] transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            ) : (
              <Moon className="h-[19px] w-[19px] transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja (${cartCount} item)`}
            className={`btn-sheen relative flex h-10 items-center gap-2 rounded-xl bg-[#0B1220] px-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 hover:bg-[#1A2740] hover:shadow-[0_6px_18px_rgba(11,18,32,0.22)] active:translate-y-0 dark:bg-white dark:text-[#0B1220] dark:hover:bg-slate-200 ${
              cartBump ? 'animate-cart-bump' : ''
            }`}
          >
            <ShoppingBag className="h-[17px] w-[17px]" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              data-testid="cart-badge-count"
              className="tabular-price inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-gradient-to-br from-[#FF7A1A] to-amber-500 px-1.5 text-xs font-semibold text-white"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu seluler"
          className="animate-fade-in border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-white/10 dark:bg-[#0B1220]"
        >
          <div className="flex flex-col">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex min-h-[44px] items-center justify-between border-b border-slate-100 text-left text-sm font-medium text-[#0B1220] dark:border-white/10 dark:text-white"
            >
              <span>Beranda</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('catalog')}
              className="flex min-h-[44px] items-center justify-between border-b border-slate-100 text-left text-sm font-medium text-[#0B1220] dark:border-white/10 dark:text-white"
            >
              <span>Katalog Produk</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('wishlist')}
              className="flex min-h-[44px] items-center justify-between border-b border-slate-100 text-left text-sm font-medium text-[#0B1220] dark:border-white/10 dark:text-white"
            >
              <span>Wishlist</span>
              <span className="tabular-price text-xs text-slate-500 dark:text-slate-400">
                {wishlistCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'promo')}
              className="flex min-h-[44px] items-center justify-between border-b border-slate-100 text-left text-sm font-medium text-[#0B1220] dark:border-white/10 dark:text-white"
            >
              <span>Promo</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'faq')}
              className="flex min-h-[44px] items-center justify-between text-left text-sm font-medium text-[#0B1220] dark:border-white/10 dark:text-white"
            >
              <span>FAQ & Bantuan</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
