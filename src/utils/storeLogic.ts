import type {
  CartItem,
  CheckoutErrors,
  CheckoutForm,
  CourierOption,
  FilterState,
  Product,
  StoreConfig,
} from '../types/store';

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getUniqueDevices(products: Product[]): string[] {
  const set = new Set<string>();
  for (const product of products) {
    for (const tag of product.deviceTags) {
      set.add(tag);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
}

export function filterAndSortProducts(products: Product[], filters: FilterState): Product[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }

    if (filters.promoOnly && !product.isPromo && !product.originalPrice) {
      return false;
    }

    if (filters.device !== 'all' && !product.deviceTags.includes(filters.device)) {
      return false;
    }

    switch (filters.priceRange) {
      case 'under-200':
        if (product.price >= 200000) return false;
        break;
      case '200-500':
        if (product.price < 200000 || product.price > 500000) return false;
        break;
      case '500-1000':
        if (product.price <= 500000 || product.price > 1000000) return false;
        break;
      case 'over-1000':
        if (product.price <= 1000000) return false;
        break;
      default:
        break;
    }

    if (query) {
      const haystack = [
        product.name,
        product.shortDescription,
        product.category,
        ...product.deviceTags,
        ...product.compatibleDevices,
      ]
        .join(' ')
        .toLowerCase();
      const tokens = query.split(/\s+/).filter(Boolean);
      const matchesAll = tokens.every((token) => {
        if (token.length <= 3) {
          const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`).test(haystack);
        }
        return haystack.includes(token);
      });
      if (!matchesAll) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'bestseller':
      sorted.sort((a, b) => {
        const diff = Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller));
        return diff !== 0 ? diff : b.reviewCount - a.reviewCount;
      });
      break;
    case 'newest':
      sorted.sort((a, b) => {
        const diff = Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        return diff !== 0 ? diff : b.rating - a.rating;
      });
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      sorted.sort(
        (a, b) =>
          getDiscountPercent(b.price, b.originalPrice) -
          getDiscountPercent(a.price, a.originalPrice)
      );
      break;
    default:
      break;
  }

  return sorted;
}

export function getSimilarProducts(
  products: Product[],
  target: Product,
  limit = 4
): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === target.category && p.id !== target.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = products.filter(
    (p) => p.category !== target.category && p.id !== target.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  savings: number;
  shippingCost: number;
  total: number;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  shippingCost = 0
): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;
  let savings = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
    if (product.originalPrice && product.originalPrice > product.price) {
      savings += (product.originalPrice - product.price) * item.quantity;
    }
  }

  const effectiveShipping = itemCount > 0 ? Math.max(0, shippingCost) : 0;
  return {
    itemCount,
    subtotal,
    savings,
    shippingCost: effectiveShipping,
    total: subtotal + effectiveShipping,
  };
}

export interface CountdownParts {
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

export function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const remaining = Math.max(0, targetMs - nowMs);
  if (remaining === 0) {
    return { hours: '00', minutes: '00', seconds: '00', expired: true };
  }
  const totalSeconds = Math.floor(remaining / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    expired: false,
  };
}

export function sanitizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function validateCheckoutForm(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Mohon isi nama lengkap minimal 2 huruf.';
  }

  const phoneDigits = form.phone.replace(/\D/g, '');
  if (!phoneDigits || phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone = 'Nomor WhatsApp/HP harus 9–15 digit angka.';
  }

  if (!form.address.trim() || form.address.trim().length < 8) {
    errors.address = 'Mohon isi alamat lengkap pengiriman.';
  }

  if (!form.city.trim()) {
    errors.city = 'Mohon isi kota atau kecamatan tujuan.';
  }

  if (!form.courierId.trim()) {
    errors.courierId = 'Pilih salah satu kurir pengiriman.';
  }

  return errors;
}

export function buildWhatsAppMessage(
  config: StoreConfig,
  form: CheckoutForm,
  items: CartItem[],
  products: Product[],
  courier: CourierOption
): string {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const totals = calculateCartTotals(items, products, courier.cost);

  const lines: string[] = [
    `Halo ${config.name}, saya ingin memesan:`,
    '',
    '*Rincian Produk*',
  ];

  items.forEach((item, index) => {
    const product = productMap.get(item.productId);
    if (!product) return;
    const lineTotal = product.price * item.quantity;
    lines.push(
      `${index + 1}. ${product.name} (${item.colorName}) x${item.quantity} — ${formatRupiah(lineTotal)}`
    );
  });

  lines.push('');
  lines.push(`Subtotal: ${formatRupiah(totals.subtotal)}`);
  lines.push(
    `Ongkir (${courier.name} ${courier.service}): ${formatRupiah(totals.shippingCost)}`
  );
  lines.push(`*Total Perkiraan: ${formatRupiah(totals.total)}*`);
  lines.push('');
  lines.push('*Data Pengiriman*');
  lines.push(`Nama: ${form.fullName.trim()}`);
  lines.push(`No. HP/WA: ${form.phone.trim()}`);
  const postalPart = form.postalCode.trim() ? ` ${form.postalCode.trim()}` : '';
  lines.push(`Alamat: ${form.address.trim()}, ${form.city.trim()}${postalPart}`);
  lines.push(`Kurir: ${courier.name} ${courier.service} (${courier.estimatedDays})`);
  if (form.notes.trim()) {
    lines.push(`Catatan: ${form.notes.trim()}`);
  }
  lines.push('');
  lines.push('Mohon konfirmasi ketersediaan stok dan instruksi pembayaran. Terima kasih.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = sanitizePhone(phoneNumber);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getSafeStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setSafeStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan error penyimpanan (misalnya private mode)
  }
}
