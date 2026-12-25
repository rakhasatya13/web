export type CategoryId =
  | 'hp'
  | 'laptop'
  | 'tablet'
  | 'smartwatch'
  | 'audio'
  | 'gaming';

export type ActivePage =
  | 'home'
  | 'catalog'
  | 'detail'
  | 'wishlist'
  | 'checkout';

export type PriceRangeId = 'all' | 'under-200' | '200-500' | '500-1000' | 'over-1000';

export type SortOption =
  | 'relevant'
  | 'bestseller'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'discount';

export interface StoreConfig {
  /** Ganti nama toko Anda di sini */
  name: string;
  /** Slogan utama pada hero */
  tagline: string;
  /** Subheadline singkat di hero */
  heroDescription: string;
  /** Nomor WhatsApp tujuan checkout dalam format internasional tanpa + (contoh: 6281234567890) */
  whatsappNumber: string;
  /** Alamat email layanan pelanggan */
  email: string;
  /** Lokasi toko / gudang pengiriman */
  city: string;
  /** Jam operasional layanan WhatsApp */
  operatingHours: string;
  /** Kode voucher / label promo unggulan */
  promoTitle: string;
  promoSubtitle: string;
  promoCode: string;
  /** Durasi hitung mundur promo dalam jam sejak kunjungan pertama */
  promoDurationHours: number;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isPromo?: boolean;
  shortDescription: string;
  description: string;
  images: string[];
  colors: ProductColor[];
  specs: ProductSpec[];
  compatibleDevices: string[];
  deviceTags: string[];
}

export interface CartItem {
  productId: string;
  colorName: string;
  quantity: number;
}

export interface CourierOption {
  id: string;
  name: string;
  service: string;
  estimatedDays: string;
  cost: number;
}

export interface CheckoutForm {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  courierId: string;
  notes: string;
}

export interface CheckoutErrors {
  fullName?: string;
  phone?: string;
  address?: string;
  city?: string;
  courierId?: string;
}

export interface FilterState {
  search: string;
  category: CategoryId | 'all';
  priceRange: PriceRangeId;
  device: string;
  sortBy: SortOption;
  promoOnly?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  productName: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
