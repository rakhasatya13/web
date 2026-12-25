import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';
import { calculateCartTotals, formatRupiah } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (productId: string, colorName: string, delta: number) => void;
  onRemoveItem: (productId: string, colorName: string) => void;
  onGoCheckout: () => void;
  onBrowseCatalog: () => void;
}

export function CartDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onGoCheckout,
  onBrowseCatalog,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const productMap = new Map(products.map((p) => [p.id, p]));
  const totals = calculateCartTotals(items, products, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-fade-in fixed inset-0 bg-[#1E0533]/55 backdrop-blur-[2px]"
      />

      <aside className="animate-drawer-in relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-[#1E0533] dark:ring-1 dark:ring-white/10">
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-white/10">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#1E0533] dark:text-white">
              Keranjang Belanja
            </h2>
            <span className="tabular-price text-xs text-slate-500 dark:text-slate-400">
              ({totals.itemCount} item)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#1E0533] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-[#260842]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#1E0533] dark:text-white">
                Keranjang masih kosong
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400">
                Tambahkan aksesoris favorit Anda untuk melanjutkan pemesanan lewat WhatsApp.
              </p>
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E0533] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FFC82C] dark:bg-white dark:text-[#1E0533] dark:hover:bg-[#FFC82C] dark:hover:text-[#1E0533]"
              >
                <span>Jelajahi Katalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-white/8">
              {items.map((item) => {
                const product = productMap.get(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.colorName}`}
                    className="flex gap-3.5 py-4"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#EDE7F6] dark:bg-[#310C54]">
                      <SmartImage
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#1E0533] dark:text-white">
                            {product.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {item.colorName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.colorName)}
                          aria-label={`Hapus ${product.name} (${item.colorName})`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-lg border border-slate-200 dark:border-white/15">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.colorName, -1)}
                            aria-label={`Kurangi jumlah ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:text-[#1E0533] dark:text-slate-300 dark:hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-price w-7 text-center text-xs font-semibold text-[#1E0533] dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.colorName, 1)}
                            disabled={item.quantity >= product.stock}
                            aria-label={`Tambah jumlah ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:text-[#1E0533] disabled:opacity-35 dark:text-slate-300 dark:hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="tabular-price text-sm font-bold text-[#1E0533] dark:text-white">
                          {formatRupiah(product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-4 dark:border-white/10 dark:bg-[#260842]/80">
            <div className="space-y-1.5 text-sm">
              {totals.savings > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                  <span>Hemat diskon</span>
                  <span className="tabular-price font-medium">
                    -{formatRupiah(totals.savings)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-1">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  Subtotal
                </span>
                <span
                  data-testid="cart-subtotal"
                  className="tabular-price text-lg font-bold text-[#1E0533] dark:text-white"
                >
                  {formatRupiah(totals.subtotal)}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ongkos kirim dihitung otomatis pada langkah Checkout sesuai kurir pilihan.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoCheckout}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FFC82C] px-5 text-sm font-bold text-[#1E0533] transition-colors hover:bg-[#F5B400]"
            >
              <span>Lanjut ke Checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
