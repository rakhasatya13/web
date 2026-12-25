import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Gamepad2,
  Headphones,
  Laptop,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Star,
  Tablet,
  Truck,
  Watch,
} from 'lucide-react';
import {
  CATEGORIES,
  FAQS,
  HERO_IMAGE,
  STORE_CONFIG,
  TESTIMONIALS,
} from '../data/storeData';
import type { CategoryId, Product } from '../types/store';
import { CATEGORY_ACCENTS } from '../utils/categoryTheme';
import { getCountdownParts, getSafeStorage, setSafeStorage } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface HomeViewProps {
  products: Product[];
  wishlistIds: string[];
  onShopNow: () => void;
  onShopPromo: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORY_ICONS: Record<CategoryId, typeof Smartphone> = {
  hp: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  smartwatch: Watch,
  audio: Headphones,
  gaming: Gamepad2,
};

const PROMO_STORAGE_KEY = 'karsa-promo-end';

const MARQUEE_ITEMS = [
  { text: 'Garansi Resmi 12 Bulan', dot: 'bg-emerald-400' },
  { text: 'Kirim Hari yang Sama', dot: 'bg-sky-400' },
  { text: 'Material Aluminium & Titanium', dot: 'bg-[#FF7A1A]' },
  { text: 'Konsultasi Cepat via WhatsApp', dot: 'bg-indigo-400' },
  { text: '24 Aksesoris Kurasi Pilihan', dot: 'bg-rose-400' },
  { text: 'Tanpa Login · Checkout Praktis', dot: 'bg-amber-400' },
];

const STORE_BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Garansi Resmi 12 Bulan',
    description:
      'Setiap produk elektronik dilindungi garansi tukar baru untuk cacat pabrik tanpa proses berbelit.',
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    hoverBorder: 'hover:border-emerald-400/50',
  },
  {
    icon: Truck,
    title: 'Kirim Hari yang Sama',
    description:
      'Pesanan terkonfirmasi sebelum pukul 15.00 WIB diproses dan dikirim langsung dari Jakarta Selatan.',
    iconBg: 'bg-blue-50 dark:bg-blue-500/15',
    iconColor: 'text-blue-600 dark:text-blue-400',
    hoverBorder: 'hover:border-blue-400/50',
  },
  {
    icon: Award,
    title: 'Kurasi Material Presisi',
    description:
      'Kami hanya memilih aksesoris bermaterial aluminium, titanium, silikon matte, dan nilon kepang awet.',
    iconBg: 'bg-orange-50 dark:bg-orange-500/15',
    iconColor: 'text-[#EA580C] dark:text-[#FF9549]',
    hoverBorder: 'hover:border-[#FF7A1A]/50',
  },
  {
    icon: MessageCircle,
    title: 'Konsultasi via WhatsApp',
    description:
      'Bingung memilih kabel, charger, atau ukuran casing? Tim kami siap membantu cek kompatibilitas.',
    iconBg: 'bg-teal-50 dark:bg-teal-500/15',
    iconColor: 'text-teal-600 dark:text-teal-400',
    hoverBorder: 'hover:border-teal-400/50',
  },
];

const TESTIMONIAL_ACCENTS = [
  {
    bar: 'from-[#FF7A1A] to-amber-400',
    avatar: 'bg-orange-100 text-[#D95B00] dark:bg-orange-500/20 dark:text-[#FF9549]',
  },
  {
    bar: 'from-blue-500 to-sky-400',
    avatar: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  },
  {
    bar: 'from-indigo-500 to-teal-400',
    avatar: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  },
];

export function HomeView({
  products,
  wishlistIds,
  onShopNow,
  onShopPromo,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: HomeViewProps) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newest = products.filter((p) => p.isNew).slice(0, 4);

  const [promoTargetMs] = useState<number>(() => {
    const saved = getSafeStorage<number | null>(PROMO_STORAGE_KEY, null);
    const now = Date.now();
    if (saved && saved > now) return saved;
    const next = now + STORE_CONFIG.promoDurationHours * 3600 * 1000;
    setSafeStorage(PROMO_STORAGE_KEY, next);
    return next;
  });

  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(promoTargetMs, Date.now())
  );
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(promoTargetMs, Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [promoTargetMs]);

  return (
    <div className="space-y-16 pb-8 sm:space-y-22">
      {/* 1. HERO + SLIM VALUE TICKER */}
      <div>
        <section className="relative overflow-hidden bg-[#0B1220] text-white">
          <div className="absolute inset-0 overflow-hidden">
            <SmartImage
              src={HERO_IMAGE}
              alt="Koleksi aksesoris gadget Karsa Gear"
              eager
              className="animate-ken-burns h-full w-full object-cover object-[72%_center] opacity-85 sm:object-right sm:opacity-100"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/90 to-[#0B1220]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-transparent to-[#0B1220]/30 sm:from-[#0B1220]/45"
            />
            {/* Soft drifting ambient color accents */}
            <div
              aria-hidden="true"
              className="animate-float-orb pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FF7A1A]/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-float-orb-slow pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-500/16 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-float-orb pointer-events-none absolute right-8 top-6 h-56 w-56 rounded-full bg-indigo-500/14 blur-3xl"
            />
          </div>

          <div className="relative mx-auto flex min-h-[500px] max-w-[1200px] flex-col justify-center px-4 py-16 sm:min-h-[560px] sm:px-6 lg:min-h-[600px]">
            <div className="max-w-xl">
              <p
                style={{ animationDelay: '40ms' }}
                className="animate-hero-rise mb-3.5 inline-flex items-center gap-2 text-sm font-medium text-[#FF9549]"
              >
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF7A1A] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF7A1A]" />
                </span>
                <span>{STORE_CONFIG.name} · Edisi 2026</span>
              </p>
              <h1
                style={{ animationDelay: '120ms' }}
                className="animate-hero-rise text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
              >
                {STORE_CONFIG.tagline}
              </h1>
              <p
                style={{ animationDelay: '210ms' }}
                className="animate-hero-rise mt-5 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:text-base"
              >
                {STORE_CONFIG.heroDescription}
              </p>

              <div
                style={{ animationDelay: '300ms' }}
                className="animate-hero-rise mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <button
                  type="button"
                  onClick={onShopNow}
                  className="btn-sheen group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7A1A] to-[#FF9436] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,122,26,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(255,122,26,0.44)] active:translate-y-0"
                >
                  <span>Belanja Sekarang</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onShopPromo}
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-white/20 bg-white/8 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/14"
                >
                  Lihat Promo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle colorful marquee bar */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-white/10 bg-[#0E1729] py-2.5 text-xs font-medium text-slate-200"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item.text}-${idx}`} className="inline-flex items-center gap-2.5">
                <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
                <span>{item.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. KATEGORI BERIKON */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="kategori-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="kategori-heading"
                className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
              >
                Belanja per Kategori
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Pilih lini aksesoris yang paling cocok dengan perangkat utama Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#D95B00] transition-colors hover:text-[#FF7A1A] sm:self-auto dark:text-[#FF9549]"
            >
              <span>Lihat semua (24)</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const accent = CATEGORY_ACCENTS[category.id];
            return (
              <Reveal key={category.id} delayMs={idx * 55}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className={`group flex h-full w-full flex-col items-start rounded-2xl border border-slate-200/80 bg-white p-4 text-left transition-all duration-300 hover:-translate-y-1 ${accent.hoverBorder} ${accent.glowShadow} dark:border-white/10 dark:bg-[#111B2E]`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 ${accent.iconBg} ${accent.iconText} ${accent.iconHoverBg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-[#0B1220] dark:text-white">
                    {category.shortName}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    4 produk
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUK TERLARIS */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="terlaris-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="terlaris-heading"
                className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
              >
                Produk Terlaris
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Paling sering dipilih pelanggan untuk produktivitas dan mobilitas harian.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#D95B00] transition-colors hover:text-[#FF7A1A] sm:self-auto dark:text-[#FF9549]"
            >
              <span>Jelajahi katalog</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 70}>
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. BANNER PROMO DENGAN HITUNG MUNDUR */}
      <section id="promo" className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="promo-heading">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1220] via-[#131F3A] to-[#1E1B4B] px-6 py-10 text-white shadow-[0_20px_50px_rgba(11,18,32,0.18)] sm:px-10 sm:py-12 lg:px-14">
            {/* Soft drifting accent glows inside promo banner */}
            <div
              aria-hidden="true"
              className="animate-float-orb pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#FF7A1A]/24 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-float-orb-slow pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="mb-2.5 inline-flex items-center gap-2 text-sm font-medium text-[#FF9F5A]">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF7A1A] opacity-80" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF7A1A]" />
                  </span>
                  <span>Penawaran terbatas · Kode {STORE_CONFIG.promoCode}</span>
                </p>
                <h2
                  id="promo-heading"
                  className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl [text-wrap:balance]"
                >
                  {STORE_CONFIG.promoTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {STORE_CONFIG.promoSubtitle}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onShopPromo}
                    className="btn-sheen group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF7A1A] to-[#FF9436] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(255,122,26,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,122,26,0.44)] active:translate-y-0"
                  >
                    <span>Lihat Produk Promo</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="shrink-0">
                <p className="mb-3 text-xs font-medium text-sky-200/80">
                  {countdown.expired ? 'Promo telah berakhir' : 'Berakhir dalam'}
                </p>
                <div
                  className="flex items-center gap-3"
                  role="timer"
                  aria-live="off"
                  aria-label={`Sisa waktu promo ${countdown.hours} jam ${countdown.minutes} menit ${countdown.seconds} detik`}
                >
                  {[
                    { value: countdown.hours, label: 'Jam' },
                    { value: countdown.minutes, label: 'Menit' },
                    { value: countdown.seconds, label: 'Detik' },
                  ].map((unit, idx) => (
                    <div key={unit.label} className="flex items-center gap-3">
                      <div className="flex w-[76px] flex-col items-center rounded-2xl border border-white/15 bg-white/10 py-3.5 backdrop-blur-md transition-transform duration-200 hover:scale-105 sm:w-[88px]">
                        <span
                          key={unit.value}
                          className="animate-tick-pop font-mono text-2xl font-semibold text-white tabular-price sm:text-3xl"
                        >
                          {unit.value}
                        </span>
                        <span className="mt-1 text-[11px] text-slate-300">{unit.label}</span>
                      </div>
                      {idx < 2 && (
                        <span aria-hidden="true" className="animate-pulse text-xl font-semibold text-[#FF9549]">
                          :
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. PRODUK TERBARU */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="terbaru-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="terbaru-heading"
                className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
              >
                Rilisan Terbaru
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Penyempurnaan terbaru untuk meja kerja, perangkat mobile, dan setup gaming.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 70}>
              <ProductCard
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. KEUNGGULAN TOKO */}
      <section
        className="bg-gradient-to-b from-slate-50/90 via-blue-50/35 to-slate-50/60 py-16 dark:from-[#0F172A]/80 dark:via-[#111B2E]/60 dark:to-[#0B1220]"
        aria-labelledby="keunggulan-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-xl">
              <h2
                id="keunggulan-heading"
                className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
              >
                Standar Layanan {STORE_CONFIG.name}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Pengalaman belanja ringkas dari memilih produk hingga paket tiba di tangan.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 65}>
                  <div
                    className={`group h-full space-y-3 rounded-2xl border border-slate-200/70 bg-white/90 p-5 shadow-[0_2px_10px_rgba(11,18,32,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(11,18,32,0.07)] dark:border-white/10 dark:bg-[#111B2E] ${item.hoverBorder}`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${item.iconBg} ${item.iconColor}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-[15px] font-semibold text-[#0B1220] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONI (Contoh) */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="testimoni-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="testimoni-heading"
                className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
              >
                Ulasan Pelanggan
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Contoh testimoni pembeli untuk gambaran pengalaman penggunaan produk.
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Data contoh · Dapat diganti ulasan asli
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const accent = TESTIMONIAL_ACCENTS[idx % TESTIMONIAL_ACCENTS.length];
            const initials = item.name
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('');
            return (
              <Reveal key={item.id} delayMs={idx * 80}>
                <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_10px_rgba(11,18,32,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(11,18,32,0.08)] dark:border-white/10 dark:bg-[#111B2E]">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${accent.bar}`}
                  />
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span
                        className="inline-flex items-center gap-0.5 text-[#FF7A1A]"
                        aria-label={`Rating ${item.rating} dari 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                      <span>Contoh testimoni</span>
                    </div>
                    <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/8">
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${accent.avatar}`}
                    >
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1220] dark:text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.role} · {item.city}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400 dark:text-slate-500">
                        {item.productName}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="mx-auto max-w-[820px] px-4 sm:px-6" aria-labelledby="faq-heading">
        <Reveal>
          <div className="mb-8 text-center">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[28px] dark:text-white"
            >
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Informasi singkat seputar pemesanan, garansi, dan pengiriman.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-5 shadow-[0_2px_10px_rgba(11,18,32,0.03)] dark:divide-white/10 dark:border-white/10 dark:bg-[#111B2E]">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#0B1220] transition-colors hover:text-[#FF7A1A] dark:text-white dark:hover:text-[#FF9549]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#FF7A1A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
