import test from 'node:test';
import assert from 'node:assert/strict';
import { COURIERS, PRODUCTS, STORE_CONFIG } from '../data/storeData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  filterAndSortProducts,
  formatRupiah,
  getCountdownParts,
  getDiscountPercent,
  getSimilarProducts,
  sanitizePhone,
  validateCheckoutForm,
} from './storeLogic';

test('formatRupiah formats Indonesian currency without decimals', () => {
  assert.equal(formatRupiah(0), 'Rp0');
  assert.equal(formatRupiah(129000), 'Rp129.000');
  assert.equal(formatRupiah(1490000), 'Rp1.490.000');
});

test('getDiscountPercent returns expected percentage or 0', () => {
  assert.equal(getDiscountPercent(200000, 250000), 20);
  assert.equal(getDiscountPercent(300000, undefined), 0);
  assert.equal(getDiscountPercent(300000, 200000), 0);
});

test('dataset contains 24 products across 6 categories (4 each)', () => {
  assert.equal(PRODUCTS.length, 24);
  const counts = PRODUCTS.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, {
    hp: 4,
    laptop: 4,
    tablet: 4,
    smartwatch: 4,
    audio: 4,
    gaming: 4,
  });
});

test('filterAndSortProducts filters by category, search, price, device, and sorts', () => {
  const audioItems = filterAndSortProducts(PRODUCTS, {
    search: '',
    category: 'audio',
    priceRange: 'all',
    device: 'all',
    sortBy: 'price-asc',
  });
  assert.equal(audioItems.length, 4);
  assert.ok(audioItems[0].price <= audioItems[1].price);

  const ganResults = filterAndSortProducts(PRODUCTS, {
    search: 'GaN',
    category: 'all',
    priceRange: 'all',
    device: 'all',
    sortBy: 'relevant',
  });
  assert.equal(ganResults.length, 1);
  assert.equal(ganResults[0].id, 'hp-02');

  const emptyResults = filterAndSortProducts(PRODUCTS, {
    search: 'produkyangtidakada999',
    category: 'all',
    priceRange: 'all',
    device: 'all',
    sortBy: 'relevant',
  });
  assert.equal(emptyResults.length, 0);

  const under200 = filterAndSortProducts(PRODUCTS, {
    search: '',
    category: 'all',
    priceRange: 'under-200',
    device: 'all',
    sortBy: 'relevant',
  });
  assert.ok(under200.length > 0);
  assert.ok(under200.every((p) => p.price < 200000));
});

test('getSimilarProducts excludes target and keeps same category first', () => {
  const target = PRODUCTS[0];
  const similar = getSimilarProducts(PRODUCTS, target, 4);
  assert.equal(similar.length, 4);
  assert.ok(similar.every((p) => p.id !== target.id));
  assert.equal(similar[0].category, target.category);
});

test('calculateCartTotals computes count, subtotal, savings, shipping, and total', () => {
  const items = [
    { productId: 'hp-01', colorName: 'Biru Gelap', quantity: 2 },
    { productId: 'hp-04', colorName: 'Grafit Oranye', quantity: 1 },
  ];
  const totals = calculateCartTotals(items, PRODUCTS, 18000);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 289000 * 2 + 129000);
  assert.equal(totals.savings, (369000 - 289000) * 2);
  assert.equal(totals.shippingCost, 18000);
  assert.equal(totals.total, 289000 * 2 + 129000 + 18000);

  const emptyTotals = calculateCartTotals([], PRODUCTS, 18000);
  assert.equal(emptyTotals.shippingCost, 0);
  assert.equal(emptyTotals.total, 0);
});

test('getCountdownParts formats remaining time and handles expiration', () => {
  const now = 1_000_000;
  const twoHoursFiveMinTenSec = (2 * 3600 + 5 * 60 + 10) * 1000;
  assert.deepEqual(getCountdownParts(now + twoHoursFiveMinTenSec, now), {
    hours: '02',
    minutes: '05',
    seconds: '10',
    expired: false,
  });
  assert.deepEqual(getCountdownParts(now - 500, now), {
    hours: '00',
    minutes: '00',
    seconds: '00',
    expired: true,
  });
});

test('sanitizePhone converts leading 0 to 62', () => {
  assert.equal(sanitizePhone('0812-3456-7890'), '6281234567890');
  assert.equal(sanitizePhone('+62 812 3456 7890'), '6281234567890');
});

test('validateCheckoutForm rejects invalid inputs and accepts complete form', () => {
  const invalid = validateCheckoutForm({
    fullName: '',
    phone: '123',
    address: 'Pendek',
    city: '',
    postalCode: '',
    courierId: '',
    notes: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.address);
  assert.ok(invalid.city);
  assert.ok(invalid.courierId);

  const valid = validateCheckoutForm({
    fullName: 'Budi Santoso',
    phone: '081234567890',
    address: 'Jl. Kemang Raya No. 12 RT 03/04',
    city: 'Jakarta Selatan',
    postalCode: '12730',
    courierId: 'jne-reg',
    notes: 'Mohon bubble wrap tebal',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppMessage and URL include items, address, courier, and total', () => {
  const form = {
    fullName: 'Siti Rahma',
    phone: '081298765432',
    address: 'Jl. Braga No. 88',
    city: 'Bandung',
    postalCode: '40111',
    courierId: 'jne-reg',
    notes: 'Kirim sore',
  };
  const items = [{ productId: 'hp-02', colorName: 'Hitam Matte', quantity: 1 }];
  const courier = COURIERS[0];
  const msg = buildWhatsAppMessage(STORE_CONFIG, form, items, PRODUCTS, courier);

  assert.match(msg, /Karsa Gear/);
  assert.match(msg, /Karsa Volt GaN Charger 65W/);
  assert.match(msg, /Hitam Matte/);
  assert.match(msg, /Siti Rahma/);
  assert.match(msg, /JNE Reguler/);
  assert.match(msg, /Kirim sore/);
  assert.match(msg, /Rp367\.000/);

  const url = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, msg);
  assert.ok(url.startsWith('https://wa.me/6281234567890?text='));
});
