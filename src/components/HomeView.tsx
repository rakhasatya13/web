import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Headphones,
  Instagram,
  MessageCircle,
  Quote,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Truck,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  FAQS,
  HERO_IMAGE,
  STORE_CONFIG,
  TESTIMONIALS,
} from '../data/storeData';
import type { CategoryId, Product } from '../types/store';
import { buildWhatsAppUrl, getCountdownParts, getSafeStorage, setSafeStorage } from '../utils/storeLogic';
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

const PROMO_STORAGE_KEY = 'nexora-promo-end';

const BANNER_SLIDES = [
  {
    id: 'slide-promo',
    eyebrow: 'PROMO AKHIR PEKAN',
    headline: 'DISKON HINGGA',
    highlight: '28% OFF',
    sub: 'Charger GaN, Audio ANC & Aksesoris Meja Kerja',
    cta: 'Belanja Promo',
    image: '/src/assets/images/cat_hp_opt.jpg',
    action: 'promo' as const,
    gradient: 'from-[#2D0852] via-[#4C1180] to-[#1D0433]',
  },
  {
    id: 'slide-laptop',
    eyebrow: 'SETUP MEJA KERJA',
    headline: 'UPGRADE WORKSPACE',
    highlight: 'MINIMALIS',
    sub: 'Stand Aluminium, Hub USB-C 8-in-1 & Keyboard Mekanikal',
    cta: 'Lihat Kategori Laptop',
    image: '/src/assets/images/cat_laptop_opt.jpg',
    action: 'laptop' as const,
    gradient: 'from-[#1B0738] via-[#3A146B] to-[#161E4A]',
  },
  {
    id: 'slide-audio',
    eyebrow: 'AUDIO & GAMING',
    headline: 'FOKUS PENUH DENGAN',
    highlight: 'ANC PRO',
    sub: 'Headphone Wireless, TWS Hening & Mouse Gaming 52g',
    cta: 'Jelajahi Audio',
    image: '/src/assets/images/cat_audio_opt.jpg',
    action: 'audio' as const,
    gradient: 'from-[#290642] via-[#561169] to-[#1E0533]',
  },
  {
    id: 'slide-watch',
    eyebrow: 'GAYA & PROTEKSI',
    headline: 'STRAP TITANIUM &',
    highlight: 'CASE MATTE',
    sub: 'Detail presisi tahan lama untuk smartwatch harian Anda',
    cta: 'Lihat Smartwatch',
    image: '/src/assets/images/cat_watch_opt.jpg',
    action: 'smartwatch' as const,
    gradient: 'from-[#1F0636] via-[#401275] to-[#190A3B]',
  },
];

const HERO_TABS = [
  {
    id: '01',
    short: 'Aksesoris No.1',
    eyebrow: 'Retail aksesoris gadget modern',
    title: 'Toko Aksesoris Gadget No.1',
    description:
      'Koleksi pilihan untuk HP, laptop, tablet, smartwatch, audio, dan gaming. Produk original bergaransi resmi dengan pemesanan cepat lewat WhatsApp.',
    primaryLabel: 'Belanja Sekarang',
    image: HERO_IMAGE,
  },
  {
    id: '02',
    short: 'Garansi NEXORA',
    eyebrow: 'Proteksi tukar baru 12 bulan',
    title: 'Garansi Resmi NEXORA Care',
    description:
      'Setiap perangkat elektronik seperti charger GaN, power bank, keyboard, dan audio dilindungi garansi tukar baru untuk cacat pabrik tanpa ribet.',
    primaryLabel: 'Lihat Produk',
    image: '/src/assets/images/products/hp_charger_gan.jpg',
  },
  {
    id: '03',
    short: 'Promo Spesial',
    eyebrow: 'Kode promo NEXORAWEEKEND',
    title: 'Hemat hingga 28% Minggu Ini',
    description:
      'Dapatkan harga spesial untuk aksesoris terlaris mulai dari charger cepat, headphone ANC, hingga stand laptop aluminium sebelum waktu habis.',
    primaryLabel: 'Cek Produk Promo',
    image: '/src/assets/images/products/audio_headphone.jpg',
  },
  {
    id: '04',
    short: 'Kirim Cepat',
    eyebrow: 'Proses hari kerja yang sama',
    title: 'Kirim Cepat & Aman',
    description:
      'Pesanan terkonfirmasi sebelum pukul 15.00 WIB diproses langsung dari Jakarta Selatan via JNE, J&T, SiCepat BEST, maupun GoSend Instant.',
    primaryLabel: 'Mulai Belanja',
    image: '/src/assets/images/products/laptop_keyboard.jpg',
  },
];

const WHY_NEXORA = [
  { icon: BadgeCheck, title: 'Produk Original', action: 'catalog' as const },
  { icon: ShieldCheck, title: 'Garansi Resmi 12 Bln', action: 'faq' as const },
  { icon: Zap, title: 'Respon Cepat WhatsApp', action: 'wa' as const },
  { icon: CreditCard, title: 'Pembayaran QRIS & Bank', action: 'faq' as const },
  { icon: RefreshCw, title: 'Tukar Unit Cacat Pabrik', action: 'faq' as const },
  { icon: Store, title: 'Tanpa Login & Ribet', action: 'catalog' as const },
  { icon: Award, title: 'Kurasi Material Presisi', action: 'catalog' as const },
  { icon: Truck, title: 'Kirim Hari yang Sama', action: 'faq' as const },
];

const OFFICIAL_CHANNELS = [
  {
    id: 'tokopedia',
    name: 'Tokopedia',
    subtitle: 'Official Store',
    handle: 'nexora.official',
    description: 'Belanja produk resmi NEXORA melalui official store Tokopedia (contoh tautan).',
    topBar: 'from-emerald-400 to-green-600',
    badgeBg: 'bg-emerald-500 text-white',
    icon: ShoppingBag,
    sway: 'animate-sway-left',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    subtitle: 'Official Store',
    handle: 'nexoraofficial',
    description: 'Kunjungi etalase resmi NEXORA di Shopee untuk promo gratis ongkir (contoh tautan).',
    topBar: 'from-orange-400 to-orange-600',
    badgeBg: 'bg-orange-500 text-white',
    icon: Store,
    sway: 'animate-sway-right',
  },
  {
    id: 'tiktok',
    name: 'TikTok Shop',
    subtitle: 'Live & Promo',
    handle: '@nexora.gear',
    description: 'Lihat demo produk, live session, dan promo kilat NEXORA di TikTok Shop (contoh tautan).',
    topBar: 'from-cyan-400 via-slate-900 to-rose-500',
    badgeBg: 'bg-slate-900 text-white',
    icon: Headphones,
    sway: 'animate-sway-left',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: 'Update & Promo',
    handle: '@nexora.id',
    description: 'Ikuti katalog visual, tips setup meja kerja, dan rilisan terbaru NEXORA (contoh tautan).',
    topBar: 'from-amber-400 via-rose-500 to-purple-600',
    badgeBg: 'bg-gradient-to-br from-amber-500 via-rose-500 to-purple-600 text-white',
    icon: Instagram,
    sway: 'animate-sway-right',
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

  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const [heroTabIdx, setHeroTabIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [flippedChannels, setFlippedChannels] = useState<string[]>([]);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');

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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(promoTargetMs, Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [promoTargetMs]);

  useEffect(() => {
    if (bannerPaused) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [bannerPaused]);

  const activeBanner = BANNER_SLIDES[bannerIdx];
  const prevBanner = BANNER_SLIDES[(bannerIdx - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length];
  const nextBanner = BANNER_SLIDES[(bannerIdx + 1) % BANNER_SLIDES.length];
  const activeHero = HERO_TABS[heroTabIdx];
  const activeReview = TESTIMONIALS[reviewIdx];

  const waUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    `Halo ${STORE_CONFIG.name}, saya ingin konsultasi mengenai aksesoris gadget.`
  );

  const handleBannerAction = (action: (typeof BANNER_SLIDES)[number]['action']) => {
    if (action === 'promo') return onShopPromo();
    onSelectCategory(action);
  };

  const handleHeroPrimary = () => {
    if (heroTabIdx === 2) return onShopPromo();
    onShopNow();
  };

  const handleWhyAction = (action: (typeof WHY_NEXORA)[number]['action']) => {
    if (action === 'catalog') return onShopNow();
    if (action === 'faq') {
      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  };

  const toggleChannelFlip = (id: string) => {
    setFlippedChannels((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const reviewInitials = activeReview.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  return (
    <div className="space-y-16 pb-10 sm:space-y-24">
      {/* 1. PROMO BANNER CAROUSEL (KLA top showcase style) */}
      <section
        aria-label="Promo dan penawaran menarik NEXORA"
        onMouseEnter={() => setBannerPaused(true)}
        onMouseLeave={() => setBannerPaused(false)}
        className="relative overflow-hidden bg-gradient-to-b from-[#24063E] via-[#210539] to-[#1A042B] pb-8 pt-6 text-white sm:pt-8"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-4 px-4 sm:gap-6">
          {/* Peeking left slide on xl desktop */}
          <button
            type="button"
            onClick={() =>
              setBannerIdx((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
            }
            aria-label={`Promo sebelumnya: ${prevBanner.headline}`}
            className="hidden h-[290px] w-[180px] shrink-0 overflow-hidden rounded-3xl border border-white/10 opacity-30 transition-opacity hover:opacity-55 xl:block"
          >
            <SmartImage
              src={prevBanner.image}
              alt={prevBanner.headline}
              className="h-full w-full object-cover"
            />
          </button>

          {/* Main active slide */}
          <div className="relative w-full max-w-[960px]">
            <div
              key={activeBanner.id}
              className={`animate-fade-in relative grid min-h-[290px] grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r shadow-[0_24px_60px_rgba(0,0,0,0.42)] sm:min-h-[340px] md:grid-cols-12 ${activeBanner.gradient}`}
            >
              <div className="relative z-10 flex flex-col justify-center p-6 sm:p-10 md:col-span-7">
                <p className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FFC82C] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeBanner.eyebrow}</span>
                </p>
                <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  {activeBanner.headline}{' '}
                  <span className="inline-block rounded-lg bg-[#FFC82C] px-2.5 py-0.5 text-[#1E0533] shadow-sm">
                    {activeBanner.highlight}
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-purple-100/85 sm:text-[15px]">
                  {activeBanner.sub}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleBannerAction(activeBanner.action)}
                    className="btn-sheen group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC82C] px-6 py-2.5 text-sm font-bold text-[#1E0533] shadow-[0_8px_22px_rgba(255,200,44,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#F5B400]"
                  >
                    <span>{activeBanner.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative hidden overflow-hidden md:col-span-5 md:block [mask-image:linear-gradient(to_right,transparent_0%,black_32%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_32%)]">
                <SmartImage
                  src={activeBanner.image}
                  alt={activeBanner.sub}
                  eager
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Side arrow buttons (tablet/desktop only so mobile text is never obscured) */}
            <button
              type="button"
              onClick={() =>
                setBannerIdx((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
              }
              aria-label="Promo sebelumnya"
              className="hidden sm:flex absolute -left-5 top-1/2 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#1A042B]/80 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#FFC82C] hover:text-[#1E0533]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setBannerIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
              aria-label="Promo berikutnya"
              className="hidden sm:flex absolute -right-5 top-1/2 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#1A042B]/80 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#FFC82C] hover:text-[#1E0533]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Peeking right slide on xl desktop */}
          <button
            type="button"
            onClick={() => setBannerIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
            aria-label={`Promo berikutnya: ${nextBanner.headline}`}
            className="hidden h-[290px] w-[180px] shrink-0 overflow-hidden rounded-3xl border border-white/10 opacity-30 transition-opacity hover:opacity-55 xl:block"
          >
            <SmartImage
              src={nextBanner.image}
              alt={nextBanner.headline}
              className="h-full w-full object-cover"
            />
          </button>
        </div>

        {/* Carousel dots (with mobile arrows flanking) */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setBannerIdx((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
            }
            aria-label="Promo sebelumnya"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#FFC82C] hover:text-[#1E0533] sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Pilih slide promo">
            {BANNER_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === bannerIdx}
                aria-label={`Tampilkan promo ${idx + 1}`}
                onClick={() => setBannerIdx(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === bannerIdx
                    ? 'w-7 bg-[#FFC82C]'
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setBannerIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
            aria-label="Promo berikutnya"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#FFC82C] hover:text-[#1E0533] sm:hidden"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 2. FLOATING SPLIT HERO WITH 3D GLOSSY ORBS (KLA signature hero!) */}
      <section
        aria-label="Keunggulan NEXORA"
        className="relative -mt-16 overflow-hidden bg-gradient-to-b from-[#1A042B] via-[#260740] to-[#1A042B] pb-14 pt-12 text-white sm:-mt-24 sm:pb-20 sm:pt-16"
      >
        {/* Decorative glossy floating gold & purple 3D orbs */}
        <div
          aria-hidden="true"
          className="nx-orb-gold animate-orb-a pointer-events-none absolute left-[34%] top-12 hidden h-9 w-9 sm:block"
        />
        <div
          aria-hidden="true"
          className="nx-orb-purple animate-orb-b pointer-events-none absolute left-[46%] top-20 hidden h-12 w-12 md:block"
        />
        <div
          aria-hidden="true"
          className="nx-orb-gold animate-orb-b pointer-events-none absolute bottom-44 left-[6%] h-10 w-10 opacity-90 sm:bottom-36 sm:left-[18%]"
        />
        <div
          aria-hidden="true"
          className="nx-orb-purple animate-orb-a pointer-events-none absolute bottom-32 left-[42%] hidden h-8 w-8 lg:block"
        />
        <div
          aria-hidden="true"
          className="nx-orb-gold animate-orb-a pointer-events-none absolute -left-5 top-1/2 hidden h-14 w-14 lg:block"
        />
        <div
          aria-hidden="true"
          className="animate-float-orb pointer-events-none absolute left-10 top-10 h-80 w-80 rounded-full bg-purple-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-orb-slow pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#FFC82C]/14 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left floating product showcase */}
            <div className="relative lg:col-span-6">
              <div className="animate-hero-float relative mx-auto max-w-[520px] overflow-hidden rounded-3xl border border-white/15 bg-[#2A0948] p-2.5 shadow-[0_32px_70px_rgba(0,0,0,0.55)]">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <SmartImage
                    key={activeHero.image}
                    src={activeHero.image}
                    alt={activeHero.title}
                    eager
                    className="animate-fade-in h-full w-full object-cover"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="mx-auto mt-4 h-5 w-3/4 rounded-full bg-black/45 blur-xl"
              />
            </div>

            {/* Right interactive info panel */}
            <div className="lg:col-span-6">
              <div key={activeHero.id} className="animate-hero-rise">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-purple-100 backdrop-blur-sm">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FFC82C]" />
                  <span>{activeHero.eyebrow}</span>
                </p>

                <h1 className="text-[clamp(2rem,4.1vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  {activeHero.title}
                </h1>
                <div
                  aria-hidden="true"
                  className="mt-3 h-1 w-44 rounded-full bg-gradient-to-r from-[#FFC82C] via-amber-400 to-purple-500"
                />

                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-purple-100/85 sm:text-base">
                  {activeHero.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleHeroPrimary}
                    className="btn-sheen group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FFC82C] px-6 py-2.5 text-sm font-bold text-[#1E0533] shadow-[0_10px_24px_rgba(255,200,44,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#F5B400]"
                  >
                    <span>{activeHero.primaryLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1E0533] transition-all hover:-translate-y-0.5 hover:bg-purple-50"
                  >
                    <MessageCircle className="h-4 w-4 text-purple-700" aria-hidden="true" />
                    <span>Chat WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => document.getElementById('channel')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-white/25 bg-white/6 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#FFC82C]/60 hover:bg-white/12"
                  >
                    Official Channel
                  </button>
                </div>

                {/* 4 Trust Chips */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {[
                    { icon: BadgeCheck, label: 'Produk Original' },
                    { icon: ShieldCheck, label: 'Garansi Resmi' },
                    { icon: Sparkles, label: 'Harga Spesial' },
                    { icon: Truck, label: 'Kirim Cepat' },
                  ].map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <span
                        key={chip.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3 py-1.5 text-xs font-medium text-purple-50 backdrop-blur-sm"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFC82C] text-[#1E0533]">
                          <Icon className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{chip.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Numbered 4-tab hero switcher (KLA 01 / 02 / 03 / 04 bar) */}
          <div
            role="group"
            aria-label="Pilih informasi unggulan NEXORA"
            className="relative z-10 mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {HERO_TABS.map((tab, idx) => {
              const active = idx === heroTabIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setHeroTabIdx(idx)}
                  className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? 'border-[#FFC82C] bg-[#FFC82C]/15 text-[#FFC82C] shadow-[0_8px_20px_rgba(255,200,44,0.16)]'
                      : 'border-white/12 bg-white/5 text-purple-100/75 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-xs opacity-80">{tab.id}</span>
                  <span className="truncate">{tab.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CUSTOMER REVIEW CAROUSEL (KLA style, clearly labeled Contoh testimoni) */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="testimoni-heading">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-[#FFC82C]">
                Customer Review · Contoh
              </p>
              <h2
                id="testimoni-heading"
                className="text-2xl font-extrabold leading-tight tracking-tight text-[#1E0533] sm:text-4xl dark:text-white"
              >
                Kata Mereka Setelah Belanja di{' '}
                <span className="text-purple-700 dark:text-[#FFC82C]">{STORE_CONFIG.name}</span>
              </h2>
              <div className="mt-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-purple-200/80 bg-white px-4 py-2 text-xs shadow-sm dark:border-white/15 dark:bg-white/6">
                <span className="font-extrabold text-[#1E0533] dark:text-white">5.0</span>
                <span className="inline-flex text-[#FFC82C]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
                  ))}
                </span>
                <span className="text-slate-600 dark:text-purple-100/80">
                  Data contoh ulasan · Dapat diganti ulasan asli
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Review sebelumnya"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white text-[#1E0533] transition-colors hover:border-[#FFC82C] hover:bg-[#FFC82C] hover:text-[#1E0533] dark:border-white/15 dark:bg-white/6 dark:text-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <figure
                  key={activeReview.id}
                  className="animate-fade-in relative flex-1 overflow-hidden rounded-3xl border border-purple-200/80 bg-white p-6 shadow-[0_12px_34px_rgba(30,5,51,0.06)] sm:p-8 dark:border-white/15 dark:bg-gradient-to-br dark:from-[#2B0A4C] dark:to-[#1F0638]"
                >
                  <Quote
                    aria-hidden="true"
                    className="absolute right-6 top-6 h-10 w-10 text-purple-200 dark:text-white/10"
                  />
                  <div className="mb-3 flex items-center gap-1 text-[#FFC82C]" aria-label={`Rating ${activeReview.rating} dari 5`}>
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4" fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="relative text-sm italic leading-relaxed text-slate-700 sm:text-base dark:text-purple-50">
                    “{activeReview.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFC82C] text-xs font-extrabold text-[#1E0533]"
                    >
                      {reviewInitials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#1E0533] dark:text-white">
                        {activeReview.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-purple-200/70">
                        {activeReview.role} · {activeReview.city} · {activeReview.productName}
                      </p>
                    </div>
                  </figcaption>
                </figure>

                <button
                  type="button"
                  onClick={() => setReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  aria-label="Review berikutnya"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white text-[#1E0533] transition-colors hover:border-[#FFC82C] hover:bg-[#FFC82C] hover:text-[#1E0533] dark:border-white/15 dark:bg-white/6 dark:text-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Pilih review">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === reviewIdx}
                    aria-label={`Review ${idx + 1}`}
                    onClick={() => setReviewIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === reviewIdx
                        ? 'w-7 bg-[#FFC82C]'
                        : 'w-2 bg-purple-300 hover:bg-purple-500 dark:bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. "KENAPA PILIH NEXORA?" 4x2 GOLDEN-ICON BENTO GRID */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="keunggulan-heading">
        <Reveal>
          <h2
            id="keunggulan-heading"
            className="mb-9 text-center text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-4xl dark:text-white"
          >
            Kenapa Pilih{' '}
            <span className="text-purple-700 dark:text-[#FFC82C]">{STORE_CONFIG.name}?</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_NEXORA.map((item, idx) => {
            const Icon = item.icon;
            const sharedClass =
              'group flex items-center gap-3.5 rounded-2xl border border-purple-200/80 bg-white p-4 text-left shadow-[0_4px_14px_rgba(30,5,51,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FFC82C] hover:shadow-[0_12px_28px_rgba(255,200,44,0.16)] dark:border-white/12 dark:bg-[#260842]/80';

            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFD447] to-[#F59E0B] text-[#1E0533] shadow-[0_6px_14px_rgba(255,200,44,0.3)] transition-transform duration-200 group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex-1 text-sm font-bold leading-snug text-[#1E0533] dark:text-white">
                  {item.title}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-purple-400 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFC82C] dark:text-purple-300/60"
                  aria-hidden="true"
                />
              </>
            );

            return (
              <Reveal key={item.title} delayMs={idx * 45}>
                {item.action === 'wa' ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={sharedClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleWhyAction(item.action)}
                    className={`w-full ${sharedClass}`}
                  >
                    {inner}
                  </button>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. KATEGORI PRODUK PHOTO CARDS */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="kategori-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="kategori-heading"
                className="text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-3xl dark:text-white"
              >
                Kategori Produk
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
                Temukan aksesoris gadget terbaik sesuai kebutuhan harian Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-1.5 self-start text-sm font-bold text-purple-700 transition-colors hover:text-amber-600 sm:self-auto dark:text-[#FFC82C]"
            >
              <span>Lihat semua (24)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 50}>
              <button
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-purple-200/80 bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFC82C] hover:shadow-[0_14px_28px_rgba(255,200,44,0.18)] dark:border-white/12 dark:bg-[#260842]/85"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE7F6] dark:bg-[#310C54]">
                  <SmartImage
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3.5">
                  <span className="block text-sm font-bold text-[#1E0533] dark:text-white">
                    {category.shortName}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-purple-200/65">
                    4 produk
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. PRODUK TERLARIS */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="terlaris-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="terlaris-heading"
                className="text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-3xl dark:text-white"
              >
                Produk Terlaris
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
                Paling sering dipilih pelanggan untuk produktivitas dan mobilitas harian.
              </p>
            </div>
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-1.5 self-start text-sm font-bold text-purple-700 transition-colors hover:text-amber-600 sm:self-auto dark:text-[#FFC82C]"
            >
              <span>Jelajahi katalog</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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

      {/* 7. PROMO COUNTDOWN BANNER */}
      <section id="promo" className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="promo-heading">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#340B59] via-[#250642] to-[#1A042B] px-6 py-10 text-white shadow-[0_24px_60px_rgba(20,3,36,0.38)] sm:px-10 sm:py-12 lg:px-14">
            <div
              aria-hidden="true"
              className="animate-float-orb pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#FFC82C]/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-float-orb-slow pointer-events-none absolute -bottom-20 left-10 h-64 w-64 rounded-full bg-purple-500/28 blur-3xl"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="mb-2.5 inline-flex items-center gap-2 text-sm font-semibold text-[#FFC82C]">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFC82C] opacity-80" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFC82C]" />
                  </span>
                  <span>Penawaran terbatas · Kode {STORE_CONFIG.promoCode}</span>
                </p>
                <h2
                  id="promo-heading"
                  className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl [text-wrap:balance]"
                >
                  {STORE_CONFIG.promoTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-purple-100/80 sm:text-[15px]">
                  {STORE_CONFIG.promoSubtitle}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onShopPromo}
                    className="btn-sheen group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FFC82C] px-6 py-2.5 text-sm font-bold text-[#1E0533] shadow-[0_10px_24px_rgba(255,200,44,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#F5B400]"
                  >
                    <span>Lihat Produk Promo</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="shrink-0">
                <p className="mb-3 text-xs font-medium text-purple-200/80">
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
                      <div className="flex w-[76px] flex-col items-center rounded-2xl border border-[#FFC82C]/25 bg-white/10 py-3.5 backdrop-blur-md transition-transform duration-200 hover:scale-105 sm:w-[88px]">
                        <span
                          key={unit.value}
                          className="animate-tick-pop font-mono text-2xl font-bold text-[#FFC82C] tabular-price sm:text-3xl"
                        >
                          {unit.value}
                        </span>
                        <span className="mt-1 text-[11px] text-purple-100/75">{unit.label}</span>
                      </div>
                      {idx < 2 && (
                        <span aria-hidden="true" className="animate-pulse text-xl font-bold text-[#FFC82C]">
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

      {/* 8. RILISAN TERBARU */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="terbaru-heading">
        <Reveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="terbaru-heading"
                className="text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-3xl dark:text-white"
              >
                Rilisan Terbaru
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/75">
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

      {/* 9. OFFICIAL CHANNEL HANGING LANYARD CARDS (KLA signature 3D flip cards!) */}
      <section id="channel" className="mx-auto max-w-[1200px] px-4 sm:px-6" aria-labelledby="channel-heading">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-[#FFC82C]">
                Official Channel
              </p>
              <h2
                id="channel-heading"
                className="text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-4xl dark:text-white"
              >
                Official Channel {STORE_CONFIG.name}
              </h2>
            </div>
            <div className="max-w-sm rounded-2xl border border-purple-200/80 bg-white/90 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-white/15 dark:bg-white/6 dark:text-purple-100/80">
              <strong className="block text-[#1E0533] dark:text-[#FFC82C]">
                Transaksi lebih aman
              </strong>
              Belanja dan ikuti update {STORE_CONFIG.name} melalui channel resmi agar pemesanan lebih mudah dan terpercaya.
            </div>
          </div>

          {/* Metallic rail + 4 hanging lanyard flip cards */}
          <div className="relative pt-6">
            <div
              aria-hidden="true"
              className="mx-auto mb-2 hidden h-2.5 w-full max-w-[960px] rounded-full bg-gradient-to-b from-slate-200 via-slate-400 to-slate-600 shadow-lg md:block"
            />

            <div className="mx-auto grid max-w-[980px] grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
              {OFFICIAL_CHANNELS.map((ch) => {
                const Icon = ch.icon;
                const isFlipped = flippedChannels.includes(ch.id);
                return (
                  <div key={ch.id} className={`lanyard-wrap flex flex-col items-center ${ch.sway}`}>
                    {/* Strap + clasp */}
                    <div aria-hidden="true" className="hidden flex-col items-center md:flex">
                      <div className="h-7 w-2.5 rounded-t bg-gradient-to-b from-purple-400 to-purple-700 shadow-sm" />
                      <div className="h-2.5 w-6 rounded bg-gradient-to-b from-slate-200 to-slate-400 shadow" />
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleChannelFlip(ch.id)}
                      aria-pressed={isFlipped}
                      aria-label={`${ch.name} Official ${STORE_CONFIG.name}. Ketuk untuk membalik`}
                      className={`flip-card h-[250px] w-full max-w-[215px] cursor-pointer text-left focus-visible:rounded-2xl sm:h-[270px] ${
                        isFlipped ? 'is-flipped' : ''
                      }`}
                    >
                      <div className="flip-card-inner">
                        {/* Front face */}
                        <div className="flip-card-face flex flex-col items-center justify-between overflow-hidden rounded-2xl bg-white pb-4 text-center shadow-[0_18px_36px_rgba(12,2,22,0.28)]">
                          <div className={`h-14 w-full bg-gradient-to-r ${ch.topBar}`} />
                          <div className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md">
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full ${ch.badgeBg}`}>
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                          </div>
                          <div className="px-3">
                            <p className="text-base font-extrabold text-[#1E0533]">{ch.name}</p>
                            <p className="text-[11px] font-medium text-slate-500">{ch.subtitle}</p>
                            <p className="mt-2 text-[10px] font-bold tracking-widest text-purple-700">
                              {STORE_CONFIG.name}
                            </p>
                          </div>
                          <div className="w-full px-4">
                            <div
                              aria-hidden="true"
                              className="mx-auto mb-1.5 h-5 w-full opacity-75"
                              style={{
                                backgroundImage:
                                  'repeating-linear-gradient(90deg, #1E0533 0px, #1E0533 2px, transparent 2px, transparent 5px)',
                              }}
                            />
                            <p className="text-[10px] font-medium text-slate-400">
                              Ketuk untuk detail
                            </p>
                          </div>
                        </div>

                        {/* Back face */}
                        <div className="flip-card-face flip-card-back flex flex-col justify-between rounded-2xl border border-[#FFC82C]/40 bg-gradient-to-br from-[#2B0A4C] to-[#1A042B] p-5 text-white shadow-[0_18px_36px_rgba(12,2,22,0.45)]">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFC82C]">
                              {ch.subtitle}
                            </p>
                            <h3 className="mt-1 text-lg font-extrabold">{ch.name}</h3>
                            <p className="mt-2.5 text-xs leading-relaxed text-purple-100/80">
                              {ch.description}
                            </p>
                          </div>
                          <div className="space-y-2 border-t border-white/15 pt-3">
                            <p className="font-mono text-xs text-[#FFC82C]">{ch.handle}</p>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/90">
                              <span>Ketuk lagi untuk balik</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-center text-xs text-slate-500 dark:text-purple-200/60">
              Klik atau ketuk kartu untuk membalik dan melihat info akun resmi contoh {STORE_CONFIG.name}.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className="mx-auto max-w-[820px] px-4 sm:px-6" aria-labelledby="faq-heading">
        <Reveal>
          <div className="mb-8 text-center">
            <h2
              id="faq-heading"
              className="text-2xl font-extrabold tracking-tight text-[#1E0533] sm:text-3xl dark:text-white"
            >
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75">
              Informasi singkat seputar pemesanan, garansi, dan pengiriman.
            </p>
          </div>

          <div className="divide-y divide-purple-200/70 rounded-2xl border border-purple-200/80 bg-white px-5 shadow-[0_4px_20px_rgba(30,5,51,0.04)] dark:divide-white/10 dark:border-white/12 dark:bg-[#260842]/85">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#1E0533] transition-colors hover:text-purple-700 dark:text-white dark:hover:text-[#FFC82C]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-purple-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#FFC82C]' : ''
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
                      <p className="pb-5 pr-6 text-sm leading-relaxed text-slate-600 dark:text-purple-100/75">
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
