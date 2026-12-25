import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CheckoutView } from './components/CheckoutView';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ProductDetailView } from './components/ProductDetailView';
import { WishlistView } from './components/WishlistView';
import { PRODUCTS } from './data/storeData';
import type {
  ActivePage,
  CartItem,
  CategoryId,
  FilterState,
  Product,
} from './types/store';
import { getSafeStorage, setSafeStorage } from './utils/storeLogic';

const CART_STORAGE_KEY = 'nexora-cart';
const WISHLIST_STORAGE_KEY = 'nexora-wishlist';
const THEME_STORAGE_KEY = 'nexora-theme';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'all',
  priceRange: 'all',
  device: 'all',
  sortBy: 'relevant',
  promoOnly: false,
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const bumpTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() =>
    getSafeStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    getSafeStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    setSafeStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    setSafeStorage(WISHLIST_STORAGE_KEY, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      setSafeStorage(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      setSafeStorage(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (bumpTimerRef.current) window.clearTimeout(bumpTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const triggerCartBump = useCallback(() => {
    setCartBump(false);
    window.requestAnimationFrame(() => {
      setCartBump(true);
      if (bumpTimerRef.current) window.clearTimeout(bumpTimerRef.current);
      bumpTimerRef.current = window.setTimeout(() => setCartBump(false), 380);
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const handleNavigate = useCallback((page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    setCartOpen(false);
    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectCategory = useCallback((category: CategoryId) => {
    setFilters({ ...DEFAULT_FILTERS, category });
    setActivePage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShopPromo = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, promoOnly: true, sortBy: 'discount' });
    setActivePage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProduct = useCallback((product: Product) => {
    setSelectedProductId(product.id);
    setActivePage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, colorName?: string, quantity = 1) => {
      const chosenColor = colorName ?? product.colors[0]?.name ?? 'Standar';
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.colorName === chosenColor
        );
        if (idx >= 0) {
          const next = [...prev];
          const updatedQty = Math.min(product.stock, next[idx].quantity + quantity);
          next[idx] = { ...next[idx], quantity: updatedQty };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            colorName: chosenColor,
            quantity: Math.min(product.stock, Math.max(1, quantity)),
          },
        ];
      });
      triggerCartBump();
      showToast(`${product.name} ditambahkan ke keranjang`);
    },
    [showToast, triggerCartBump]
  );

  const handleUpdateQty = useCallback(
    (productId: string, colorName: string, delta: number) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const maxStock = product?.stock ?? 99;
      setCart((prev) =>
        prev
          .map((item) => {
            if (item.productId !== productId || item.colorName !== colorName) {
              return item;
            }
            const nextQty = Math.min(maxStock, item.quantity + delta);
            return { ...item, quantity: nextQty };
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback((productId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.colorName === colorName)
      )
    );
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`${product.name} dihapus dari wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`${product.name} disimpan ke wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1FC] text-[#1E0533] transition-colors duration-200 dark:bg-[#1A042B] dark:text-[#F8F5FC]">
      <Navbar
        activePage={activePage}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        cartBump={cartBump}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <div
          key={activePage === 'detail' ? `detail-${selectedProductId}` : activePage}
          className="animate-page-in"
        >
          {activePage === 'home' && (
            <HomeView
              products={PRODUCTS}
              wishlistIds={wishlistIds}
              onShopNow={() => handleNavigate('catalog')}
              onShopPromo={handleShopPromo}
              onSelectCategory={handleSelectCategory}
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {activePage === 'catalog' && (
            <CatalogView
              products={PRODUCTS}
              filters={filters}
              wishlistIds={wishlistIds}
              onChangeFilters={(partial) =>
                setFilters((prev) => ({ ...prev, ...partial }))
              }
              onResetFilters={() => setFilters(DEFAULT_FILTERS)}
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {activePage === 'detail' && (
            <ProductDetailView
              product={selectedProduct}
              allProducts={PRODUCTS}
              wishlistIds={wishlistIds}
              onBack={() => handleNavigate('catalog')}
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {activePage === 'wishlist' && (
            <WishlistView
              products={PRODUCTS}
              wishlistIds={wishlistIds}
              onBrowseCatalog={() => handleNavigate('catalog')}
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {activePage === 'checkout' && (
            <CheckoutView
              items={cart}
              products={PRODUCTS}
              onBackToCatalog={() => handleNavigate('catalog')}
              onOrderReady={() => showToast('Format pesanan WhatsApp berhasil dibuat')}
              onClearCart={handleClearCart}
            />
          )}
        </div>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onGoCheckout={() => handleNavigate('checkout')}
        onBrowseCatalog={() => handleNavigate('catalog')}
      />

      <FloatingWhatsApp hidden={cartOpen || activePage === 'checkout' || activePage === 'detail'} />

      {/* Subtle feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-20 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full bg-[#280944] px-4 py-2.5 text-sm font-medium text-white shadow-xl ring-1 ring-[#FFC82C]/30 sm:bottom-6 dark:bg-[#FFC82C] dark:text-[#1E0533]"
        >
          <Check className="h-4 w-4 shrink-0 text-[#FFC82C] dark:text-[#1E0533]" aria-hidden="true" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}
