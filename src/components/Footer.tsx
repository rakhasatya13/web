import { MessageCircle } from 'lucide-react';
import { CATEGORIES, STORE_CONFIG } from '../data/storeData';
import type { ActivePage, CategoryId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/storeLogic';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Halo ${STORE_CONFIG.name}, saya ingin bertanya mengenai produk aksesoris gadget.`
  );

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50/70 dark:border-white/10 dark:bg-[#080E19]">
      <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 sm:px-6 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight text-[#0B1220] dark:text-white">
              {STORE_CONFIG.name}
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {STORE_CONFIG.heroDescription}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              {STORE_CONFIG.city} · {STORE_CONFIG.operatingHours}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#0B1220] dark:text-white">
              Kategori
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="transition-colors hover:text-[#FF7A1A]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#0B1220] dark:text-white">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  Semua Produk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wishlist')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  Wishlist Tersimpan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  Checkout
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'faq')}
                  className="transition-colors hover:text-[#FF7A1A]"
                >
                  Tanya Jawab (FAQ)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#0B1220] dark:text-white">
              Layanan Pelanggan
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Butuh rekomendasi kompatibilitas atau cek stok cepat? Hubungi tim kami lewat WhatsApp.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#FF7A1A] dark:bg-white dark:text-[#0B1220] dark:hover:bg-[#FF7A1A] dark:hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat WhatsApp</span>
            </a>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">{STORE_CONFIG.email}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.name}. Seluruh hak cipta dilindungi.</p>
          <p>Data keranjang dan wishlist tersimpan aman di browser Anda.</p>
        </div>
      </div>
    </footer>
  );
}
