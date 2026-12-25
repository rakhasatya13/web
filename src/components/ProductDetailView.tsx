import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { CATEGORIES } from '../data/storeData';
import type { Product } from '../types/store';
import {
  formatRupiah,
  getDiscountPercent,
  getSimilarProducts,
} from '../utils/storeLogic';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailView({
  product,
  allProducts,
  wishlistIds,
  onBack,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailViewProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'Standar');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedColor(product.colors[0]?.name ?? 'Standar');
    setQuantity(1);
  }, [product]);

  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.name ?? product.category;
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isWishlisted = wishlistIds.includes(product.id);
  const similar = getSimilarProducts(allProducts, product, 4);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, quantity);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 pb-24 sm:px-6 sm:py-10 lg:pb-12">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1220] dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Katalog</span>
      </button>

      {/* Main split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Gallery */}
        <div className="space-y-3 lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#DDE2E8] dark:bg-[#162033]">
            <SmartImage
              src={product.images[selectedImageIdx] ?? product.images[0]}
              alt={`${product.name} — gambar ${selectedImageIdx + 1}`}
              eager
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`Tampilkan foto ${idx + 1} dari ${product.name}`}
                  aria-current={selectedImageIdx === idx}
                  className={`aspect-[4/3] overflow-hidden rounded-xl bg-[#DDE2E8] transition-all dark:bg-[#162033] ${
                    selectedImageIdx === idx
                      ? 'ring-2 ring-[#FF7A1A] ring-offset-2 ring-offset-white dark:ring-offset-[#0B1220]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase module */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{categoryName}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-price">
                <Star className="h-3.5 w-3.5 text-[#FF7A1A]" fill="currentColor" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount} ulasan)
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  product.stock > 5
                    ? 'font-medium text-emerald-700 dark:text-emerald-400'
                    : 'font-medium text-amber-700 dark:text-amber-400'
                }
              >
                Stok {product.stock} tersisa
              </span>
            </div>

            <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#0B1220] sm:text-3xl dark:text-white [text-wrap:balance]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="tabular-price text-2xl font-bold text-[#0B1220] sm:text-3xl dark:text-white">
                {formatRupiah(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="tabular-price text-base text-slate-400 line-through dark:text-slate-500">
                    {formatRupiah(product.originalPrice)}
                  </span>
                  <span className="text-sm font-semibold text-[#D95B00] dark:text-[#FF9549]">
                    Hemat {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="mb-3 text-sm font-medium text-[#0B1220] dark:text-white">
                Pilihan Warna:{' '}
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {selectedColor}
                </span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#FF7A1A] bg-[#FF7A1A]/8 text-[#0B1220] dark:bg-[#FF7A1A]/15 dark:text-white'
                          : 'border-slate-200 text-slate-700 hover:border-slate-400 dark:border-white/15 dark:text-slate-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 rounded-full border border-black/15 dark:border-white/25"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="flex h-12 items-center rounded-xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#111B2E]"
                aria-label="Pengatur jumlah"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Kurangi jumlah"
                  className="flex h-12 w-10 items-center justify-center text-slate-600 disabled:opacity-35 dark:text-slate-300"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular-price w-8 text-center text-sm font-semibold text-[#0B1220] dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  aria-label="Tambah jumlah"
                  className="flex h-12 w-10 items-center justify-center text-slate-600 disabled:opacity-35 dark:text-slate-300"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF7A1A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E9680E]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Tambah ke Keranjang</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Hapus dari wishlist' : 'Simpan ke wishlist'}
                aria-pressed={isWishlisted}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isWishlisted
                    ? 'border-[#FF7A1A] bg-[#FF7A1A]/10 text-[#FF7A1A]'
                    : 'border-slate-200 text-slate-600 hover:border-slate-400 dark:border-white/15 dark:text-slate-300'
                }`}
              >
                <Heart
                  className="h-5 w-5"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Specifications */}
            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-white/10">
              <h2 className="mb-3 text-sm font-semibold text-[#0B1220] dark:text-white">
                Spesifikasi
              </h2>
              <dl className="divide-y divide-slate-100 text-sm dark:divide-white/8">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#0B1220] dark:text-slate-100">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Compatible Devices */}
            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-white/10">
              <h2 className="mb-3 text-sm font-semibold text-[#0B1220] dark:text-white">
                Perangkat yang Cocok
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {product.compatibleDevices.map((dev) => (
                  <li key={dev} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A1A]"
                      aria-hidden="true"
                    />
                    <span>{dev}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <section className="mt-20 border-t border-slate-200 pt-14 dark:border-white/10">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white">
          Produk Serupa
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onSelect={onSelectProduct}
              onAddToCart={(p) => onAddToCart(p, p.colors[0]?.name ?? 'Standar', 1)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* Mobile sticky buy bar (slim, compact under 15% cap) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-[#0B1220]/95">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
            {selectedColor} · x{quantity}
          </p>
          <p className="tabular-price text-base font-bold text-[#0B1220] dark:text-white">
            {formatRupiah(product.price * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#FF7A1A] px-5 text-sm font-semibold text-white hover:bg-[#E9680E]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Tambah</span>
        </button>
      </div>
    </div>
  );
}
