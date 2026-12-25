import { MessageCircle } from 'lucide-react';
import { CATEGORIES, STORE_CONFIG } from '../data/storeData';
import type { ActivePage, CategoryId } from '../types/store';
import { buildWhatsAppUrl } from '../utils/storeLogic';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onSelectCategory: (category: CategoryId) => void;
}

const PAYMENT_METHODS = ['QRIS', 'Transfer BCA', 'Mandiri', 'BNI', 'BRI', 'GoPay', 'OVO', 'DANA'];
const COURIER_BADGES = ['JNE', 'J&T Express', 'SiCepat', 'GoSend', 'GrabExpress', 'AnterAja'];

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Halo ${STORE_CONFIG.name}, saya ingin bertanya mengenai produk aksesoris gadget.`
  );

  return (
    <footer className="mt-20 border-t border-purple-200/70 bg-white dark:border-white/10 dark:bg-[#120220]">
      {/* Final CTA strip inspired by kla.co.id */}
      <div className="border-b border-purple-200/60 bg-gradient-to-r from-[#2B0A4C] via-[#3A0D63] to-[#21063A] text-white dark:border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#FFC82C]">
              Mulai dari sini
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ingin belanja atau konsultasi dengan {STORE_CONFIG.name}?
            </h2>
            <p className="mt-2 text-sm text-purple-100/80">
              Pilih aksesoris langsung dari katalog atau chat WhatsApp resmi untuk cek kecocokan perangkat Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="btn-sheen inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#FFC82C] px-6 py-2.5 text-sm font-bold text-[#1E0533] transition-all hover:-translate-y-0.5 hover:bg-[#F5B400]"
            >
              Jelajahi Katalog
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-[#FFC82C]" aria-hidden="true" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 sm:px-6 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#5B21B6] to-[#3B0764] text-base font-extrabold text-[#FFC82C]"
              >
                N
              </span>
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-[#1E0533] dark:text-white">
                  {STORE_CONFIG.name}
                </h2>
                <p className="text-[10px] font-medium text-purple-700/80 dark:text-purple-200/70">
                  Komplit • Nyaman • Bergaransi
                </p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-purple-200/70">
              {STORE_CONFIG.heroDescription}
            </p>
            <p className="text-xs text-slate-500 dark:text-purple-200/50">
              {STORE_CONFIG.city} · {STORE_CONFIG.operatingHours}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#1E0533] dark:text-white">
              Kategori Produk
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-purple-200/70">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#1E0533] dark:text-white">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-purple-200/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                >
                  Semua Produk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wishlist')}
                  className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                >
                  Wishlist Tersimpan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                >
                  Checkout
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'faq')}
                  className="transition-colors hover:text-purple-700 dark:hover:text-[#FFC82C]"
                >
                  Tanya Jawab (FAQ)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#1E0533] dark:text-white">
              Layanan Pelanggan
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-purple-200/70">
              Butuh rekomendasi kompatibilitas atau cek stok cepat? Hubungi tim kami lewat WhatsApp.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#280944] px-5 py-2 text-sm font-semibold text-[#FFC82C] transition-colors hover:bg-[#FFC82C] hover:text-[#1E0533] dark:bg-[#FFC82C] dark:text-[#1E0533] dark:hover:bg-[#F5B400]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat WhatsApp</span>
            </a>
            <p className="mt-3 text-xs text-slate-500 dark:text-purple-200/50">{STORE_CONFIG.email}</p>
          </div>
        </div>

        {/* Payments & Couriers row inspired by kla.co.id */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-purple-200/60 pt-8 md:grid-cols-2 dark:border-white/10">
          <div>
            <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-purple-200/60">
              Metode Pembayaran
            </h4>
            <div className="flex flex-wrap gap-2 text-xs text-slate-700 dark:text-purple-100/80">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="rounded-lg border border-purple-200/70 bg-purple-50/70 px-2.5 py-1 dark:border-white/12 dark:bg-white/6"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-purple-200/60">
              Jasa Pengiriman
            </h4>
            <div className="flex flex-wrap gap-2 text-xs text-slate-700 dark:text-purple-100/80">
              {COURIER_BADGES.map((courier) => (
                <span
                  key={courier}
                  className="rounded-lg border border-purple-200/70 bg-purple-50/70 px-2.5 py-1 dark:border-white/12 dark:bg-white/6"
                >
                  {courier}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-purple-200/60 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-purple-200/50">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.name}. Seluruh hak cipta dilindungi.</p>
          <p>Data keranjang dan wishlist tersimpan aman di browser Anda.</p>
        </div>
      </div>
    </footer>
  );
}
