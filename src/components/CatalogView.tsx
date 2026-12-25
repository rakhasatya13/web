import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';
import type {
  CategoryId,
  FilterState,
  PriceRangeId,
  Product,
  SortOption,
} from '../types/store';
import { CATEGORY_ACCENTS } from '../utils/categoryTheme';
import { filterAndSortProducts, getUniqueDevices } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  products: Product[];
  filters: FilterState;
  wishlistIds: string[];
  onChangeFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const PRICE_OPTIONS: Array<{ id: PriceRangeId; label: string }> = [
  { id: 'all', label: 'Semua Harga' },
  { id: 'under-200', label: 'Di bawah Rp200rb' },
  { id: '200-500', label: 'Rp200rb – Rp500rb' },
  { id: '500-1000', label: 'Rp500rb – Rp1jt' },
  { id: 'over-1000', label: 'Di atas Rp1jt' },
];

const SORT_OPTIONS: Array<{ id: SortOption; label: string }> = [
  { id: 'relevant', label: 'Paling Relevan' },
  { id: 'bestseller', label: 'Terlaris' },
  { id: 'newest', label: 'Terbaru' },
  { id: 'price-asc', label: 'Harga Terendah' },
  { id: 'price-desc', label: 'Harga Tertinggi' },
  { id: 'discount', label: 'Diskon Terbesar' },
];

export function CatalogView({
  products,
  filters,
  wishlistIds,
  onChangeFilters,
  onResetFilters,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: CatalogViewProps) {
  const devices = getUniqueDevices(products);
  const results = filterAndSortProducts(products, filters);

  const hasActiveFilter =
    Boolean(filters.search.trim()) ||
    filters.category !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.device !== 'all' ||
    Boolean(filters.promoOnly) ||
    filters.sortBy !== 'relevant';

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1E0533] dark:text-white">
            Katalog Produk
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Menampilkan <span className="tabular-price font-semibold text-[#1E0533] dark:text-white">{results.length}</span> dari{' '}
            <span className="tabular-price">{products.length}</span> aksesoris pilihan.
          </p>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#FFC82C] hover:text-[#FFC82C] sm:self-auto dark:border-white/15 dark:text-slate-200 dark:hover:border-[#FFC82C]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Semua Filter</span>
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Filter kategori produk"
        className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
      >
        {(
          [{ id: 'all', shortName: 'Semua' }, ...CATEGORIES] as Array<{
            id: CategoryId | 'all';
            shortName: string;
          }>
        ).map((cat) => {
          const active = filters.category === cat.id;
          const activeClass =
            cat.id === 'all'
              ? 'bg-[#1E0533] text-white shadow-[0_6px_16px_rgba(11,18,32,0.18)] dark:bg-[#FFC82C] dark:text-[#1E0533]'
              : CATEGORY_ACCENTS[cat.id].tabActive;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeFilters({ category: cat.id })}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 ${
                active
                  ? `${activeClass} -translate-y-0.5`
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#260842] dark:text-slate-300 dark:hover:bg-[#350E58]'
              }`}
            >
              {cat.id !== 'all' && !active && (
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${CATEGORY_ACCENTS[cat.id].dot}`}
                />
              )}
              <span>{cat.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Search + filter selects */}
      <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:grid-cols-2 lg:grid-cols-12 dark:border-white/10 dark:bg-[#260842]/70">
        <div className="relative sm:col-span-2 lg:col-span-4">
          <label htmlFor="catalog-search" className="sr-only">
            Cari nama produk atau perangkat
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={filters.search}
            onChange={(e) => onChangeFilters({ search: e.target.value })}
            placeholder="Cari charger GaN, keyboard, iPad..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm text-[#1E0533] placeholder:text-slate-400 dark:border-white/10 dark:bg-[#1E0533] dark:text-white dark:placeholder:text-slate-500"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChangeFilters({ search: '' })}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:text-[#1E0533] dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="filter-price" className="sr-only">
            Filter rentang harga
          </label>
          <select
            id="filter-price"
            value={filters.priceRange}
            onChange={(e) => onChangeFilters({ priceRange: e.target.value as PriceRangeId })}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#1E0533] dark:border-white/10 dark:bg-[#1E0533] dark:text-white"
          >
            {PRICE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label htmlFor="filter-device" className="sr-only">
            Filter jenis perangkat
          </label>
          <select
            id="filter-device"
            value={filters.device}
            onChange={(e) => onChangeFilters({ device: e.target.value })}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#1E0533] dark:border-white/10 dark:bg-[#1E0533] dark:text-white"
          >
            <option value="all">Semua Perangkat</option>
            {devices.map((device) => (
              <option key={device} value={device}>
                {device}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="filter-sort" className="sr-only">
            Urutkan produk
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) => onChangeFilters({ sortBy: e.target.value as SortOption })}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-[#1E0533] dark:border-white/10 dark:bg-[#1E0533] dark:text-white"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                Urutkan: {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between pt-1 sm:col-span-2 lg:col-span-12">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={Boolean(filters.promoOnly)}
              onChange={(e) => onChangeFilters({ promoOnly: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 accent-[#FFC82C]"
            />
            <span>Hanya tampilkan produk sedang diskon / promo</span>
          </label>

          <span className="hidden items-center gap-1.5 text-xs text-slate-500 sm:inline-flex dark:text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pencarian langsung aktif</span>
          </span>
        </div>
      </div>

      {/* Results grid or empty state */}
      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 px-6 py-20 text-center dark:border-white/15">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-[#260842] dark:text-slate-400">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-semibold text-[#1E0533] dark:text-white">
            Produk tidak ditemukan
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Tidak ada aksesoris yang cocok dengan kombinasi pencarian atau filter saat ini. Coba
            ubah kata kunci atau atur ulang filter.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFC82C] px-5 py-2.5 text-sm font-bold text-[#1E0533] transition-colors hover:bg-[#F5B400]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Semua Filter</span>
          </button>
        </div>
      ) : (
        <div
          data-testid="catalog-grid"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {results.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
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
