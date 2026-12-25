import { ArrowRight, Heart } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface WishlistViewProps {
  products: Product[];
  wishlistIds: string[];
  onBrowseCatalog: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function WishlistView({
  products,
  wishlistIds,
  onBrowseCatalog,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: WishlistViewProps) {
  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#0B1220] dark:text-white">
          Wishlist Anda
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {saved.length > 0
            ? `${saved.length} produk favorit tersimpan di browser ini.`
            : 'Simpan aksesoris yang sedang Anda pertimbangkan agar mudah ditemukan kembali.'}
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-rose-200 bg-rose-50/40 px-6 py-20 text-center dark:border-rose-500/20 dark:bg-rose-500/5">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 dark:bg-rose-500/15 dark:text-rose-400">
            <Heart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-semibold text-[#0B1220] dark:text-white">
            Belum ada produk favorit
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Tekan ikon hati pada produk mana saja di katalog untuk menyimpannya di sini tanpa perlu login.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="btn-sheen mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7A1A] to-[#FF9436] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(255,122,26,0.28)] transition-all hover:-translate-y-0.5"
          >
            <span>Lihat Katalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {saved.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={true}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              staggerIndex={idx}
            />
          ))}
        </div>
      )}
    </section>
  );
}
