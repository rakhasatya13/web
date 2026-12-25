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
        ? 'font-semibold text-[#C98A00] dark:text-[#FFC82C]'
        : 'text-slate-600 hover:text-[#280944] dark:text-purple-100/80 dark:hover:text-white'
    }`;

  const activeUnderline = (
    <span
      aria-hidden="true"
      className="animate-nav-underline absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#FFC82C] to-amber-400"
    />
  );

  return (
    <header className="sticky top-0 z-40 border-b border-purple-200/70 bg-white/90 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#190329]/92">
      {/* Subtle purple-gold accent hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#6D28D9] via-[#FFC82C] to-[#9333EA]"
      />
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand lockup inspired by kla.co.id */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#5B21B6] via-[#7E22CE] to-[#3B0764] text-lg font-extrabold text-[#FFC82C] shadow-[0_6px_16px_rgba(126,34,206,0.35)] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105"
          >
            N
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[17px] font-extrabold tracking-tight text-[#1E0533] dark:text-white">
              {STORE_CONFIG.name}
            </span>
            <span className="hidden text-[10px] font-medium tracking-wide text-purple-700/80 sm:block dark:text-purple-200/70">
              Komplit • Nyaman • Bergaransi
            </span>
          </span>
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
            Produk
            {(activePage === 'catalog' || activePage === 'detail') && activeUnderline}
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'promo')}
            className={navLinkClass(false)}
          >
            Promo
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
            onClick={() => handleNav('home', 'channel')}
            className={navLinkClass(false)}
          >
            Channel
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
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-purple-100 hover:text-[#280944] md:hidden dark:text-purple-100/80 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Search className="h-[19px] w-[19px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="group flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-purple-100 hover:text-[#280944] dark:text-[#FFC82C] dark:hover:bg-white/10"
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
            className={`btn-sheen relative flex h-10 items-center gap-2 rounded-full bg-[#FFC82C] px-4 text-sm font-bold text-[#1E0533] shadow-[0_6px_18px_rgba(255,200,44,0.3)] whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 hover:bg-[#F5B400] hover:shadow-[0_10px_22px_rgba(255,200,44,0.42)] active:translate-y-0 ${
              cartBump ? 'animate-cart-bump' : ''
            }`}
          >
            <ShoppingBag className="h-[17px] w-[17px]" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              data-testid="cart-badge-count"
              className="tabular-price inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1E0533] px-1.5 text-xs font-bold text-[#FFC82C]"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-purple-100 md:hidden dark:text-purple-100 dark:hover:bg-white/10"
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
          className="animate-fade-in border-t border-purple-200/70 bg-white px-4 pb-4 pt-2 md:hidden dark:border-white/10 dark:bg-[#190329]"
        >
          <div className="flex flex-col">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex min-h-[44px] items-center justify-between border-b border-purple-100 text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>Beranda</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('catalog')}
              className="flex min-h-[44px] items-center justify-between border-b border-purple-100 text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>Produk & Katalog</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('wishlist')}
              className="flex min-h-[44px] items-center justify-between border-b border-purple-100 text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>Wishlist</span>
              <span className="tabular-price text-xs font-semibold text-amber-600 dark:text-[#FFC82C]">
                {wishlistCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'promo')}
              className="flex min-h-[44px] items-center justify-between border-b border-purple-100 text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>Promo</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'channel')}
              className="flex min-h-[44px] items-center justify-between border-b border-purple-100 text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>Official Channel</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'faq')}
              className="flex min-h-[44px] items-center justify-between text-left text-sm font-medium text-[#1E0533] dark:border-white/10 dark:text-white"
            >
              <span>FAQ & Bantuan</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
