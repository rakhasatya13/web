import { useEffect, useRef, useState } from 'react';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';
import type { Product } from '../types/store';
import { CATEGORY_ACCENTS } from '../utils/categoryTheme';
import { formatRupiah, getDiscountPercent } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  staggerIndex?: number;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onAddToCart,
  onToggleWishlist,
  staggerIndex,
}: ProductCardProps) {
  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.shortName ?? product.category;
  const accent = CATEGORY_ACCENTS[product.category];
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const [justAdded, setJustAdded] = useState(false);
  const [heartPop, setHeartPop] = useState(false);
  const addTimerRef = useRef<number | null>(null);
  const heartTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addTimerRef.current) window.clearTimeout(addTimerRef.current);
      if (heartTimerRef.current) window.clearTimeout(heartTimerRef.current);
    };
  }, []);

  const handleAddClick = () => {
    onAddToCart(product);
    setJustAdded(true);
    if (addTimerRef.current) window.clearTimeout(addTimerRef.current);
    addTimerRef.current = window.setTimeout(() => setJustAdded(false), 950);
  };

  const handleWishlistClick = () => {
    onToggleWishlist(product.id);
    setHeartPop(false);
    window.requestAnimationFrame(() => {
      setHeartPop(true);
      if (heartTimerRef.current) window.clearTimeout(heartTimerRef.current);
      heartTimerRef.current = window.setTimeout(() => setHeartPop(false), 400);
    });
  };

  const hasStagger = typeof staggerIndex === 'number';
  const delayMs = hasStagger ? Math.min(staggerIndex * 45, 360) : 0;

  return (
    <article
      style={hasStagger ? { animationDelay: `${delayMs}ms` } : undefined}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_2px_8px_rgba(11,18,32,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 ${accent.hoverBorder} ${accent.glowShadow} dark:border-white/10 dark:bg-[#111B2E] dark:shadow-none ${
        hasStagger ? 'animate-card-enter' : ''
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DDE2E8] dark:bg-[#162033]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="block h-full w-full text-left"
        >
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </button>

        {/* Quiet color accent dot in top-left to tie card subtly to its category */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 rounded-full ring-2 ring-white/90 transition-transform duration-300 group-hover:scale-125 dark:ring-[#0B1220]/80 ${accent.dot}`}
        />

        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={
            isWishlisted
              ? `Hapus ${product.name} dari wishlist`
              : `Simpan ${product.name} ke wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white active:scale-95 dark:bg-[#0B1220]/80 dark:hover:bg-[#0B1220] ${
            isWishlisted
              ? 'text-rose-500 dark:text-rose-400'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform ${heartPop ? 'animate-heart-pop' : ''}`}
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className={`font-semibold ${accent.softText}`}>{categoryName}</span>
          {discount > 0 ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#D95B00] dark:text-[#FF9549]">
                Hemat {discount}%
              </span>
            </>
          ) : product.isNew ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0B1220] dark:text-slate-200">Terbaru</span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-price">
            <Star
              className="h-3 w-3 text-[#FF7A1A] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              fill="currentColor"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="line-clamp-2 text-left text-[15px] font-semibold leading-snug text-[#0B1220] transition-colors hover:text-[#FF7A1A] dark:text-white dark:hover:text-[#FF9549]"
        >
          {product.name}
        </button>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="min-w-0">
            {product.originalPrice && product.originalPrice > product.price && (
              <p className="tabular-price text-xs text-slate-400 line-through dark:text-slate-500">
                {formatRupiah(product.originalPrice)}
              </p>
            )}
            <p className="tabular-price text-[15px] font-bold text-[#0B1220] dark:text-white">
              {formatRupiah(product.price)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddClick}
            aria-label={`Tambah ${product.name} ke keranjang`}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200 active:scale-90 ${
              justAdded
                ? 'scale-105 bg-emerald-500 text-white shadow-[0_6px_16px_rgba(16,185,129,0.35)]'
                : 'bg-[#0B1220] text-white hover:scale-105 hover:bg-[#FF7A1A] hover:shadow-[0_6px_16px_rgba(255,122,26,0.32)] dark:bg-white dark:text-[#0B1220] dark:hover:bg-[#FF7A1A] dark:hover:text-white'
            }`}
          >
            {justAdded ? (
              <Check className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Plus
                className="h-[18px] w-[18px] transition-transform duration-200 group-hover:rotate-90"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
