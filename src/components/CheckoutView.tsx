import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { COURIERS, STORE_CONFIG } from '../data/storeData';
import type { CartItem, CheckoutErrors, CheckoutForm, Product } from '../types/store';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  formatRupiah,
  validateCheckoutForm,
} from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

interface CheckoutViewProps {
  items: CartItem[];
  products: Product[];
  onBackToCatalog: () => void;
  onOrderReady: (message: string, url: string) => void;
  onClearCart: () => void;
}

export function CheckoutView({
  items,
  products,
  onBackToCatalog,
  onOrderReady,
  onClearCart,
}: CheckoutViewProps) {
  const [form, setForm] = useState<CheckoutForm>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    courierId: COURIERS[0].id,
    notes: '',
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [confirmed, setConfirmed] = useState<{ message: string; url: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const productMap = new Map(products.map((p) => [p.id, p]));
  const selectedCourier =
    COURIERS.find((c) => c.id === form.courierId) ?? COURIERS[0];
  const totals = calculateCartTotals(items, products, selectedCourier.cost);

  const updateField = <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof CheckoutErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildWhatsAppMessage(
      STORE_CONFIG,
      form,
      items,
      products,
      selectedCourier
    );
    const url = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, message);
    setConfirmed({ message, url });
    onOrderReady(message, url);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (confirmed) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#260842]">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E0533] dark:text-white">
            Pesanan Siap Dikirim ke WhatsApp
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Format pesanan telah dirapikan. Klik tombol di bawah untuk membuka WhatsApp dan mengirim rincian ini langsung ke {STORE_CONFIG.name}.
          </p>

          <pre className="mt-5 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-700 dark:bg-[#1E0533] dark:text-slate-200">
            {confirmed.message}
          </pre>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={confirmed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#FFC82C] px-5 text-sm font-bold text-[#1E0533] transition-colors hover:bg-[#F5B400]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Buka WhatsApp & Kirim</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopy(confirmed.message)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-medium text-[#1E0533] transition-colors hover:border-[#FFC82C] dark:border-white/15 dark:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Salin Teks</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 text-sm dark:border-white/10">
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="font-medium text-slate-600 hover:text-[#1E0533] dark:text-slate-400 dark:hover:text-white"
            >
              Ubah data pengiriman
            </button>
            <button
              type="button"
              onClick={() => {
                onClearCart();
                setConfirmed(null);
                onBackToCatalog();
              }}
              className="font-semibold text-[#B47900] hover:text-[#FFC82C] dark:text-[#FFC82C]"
            >
              Kosongkan keranjang & belanja lagi
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-[820px] px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 px-6 py-20 text-center dark:border-white/15">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-[#260842]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-[#1E0533] dark:text-white">
            Keranjang Anda masih kosong
          </h1>
          <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Pilih minimal satu produk terlebih dahulu sebelum mengisi formulir pengiriman.
          </p>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFC82C] px-5 py-2.5 text-sm font-bold text-[#1E0533] hover:bg-[#F5B400]"
          >
            <span>Lihat Katalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    );
  }

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1E0533] placeholder:text-slate-400 dark:bg-[#1E0533] dark:text-white dark:placeholder:text-slate-500 ${
      hasError
        ? 'border-red-500 dark:border-red-400'
        : 'border-slate-200 focus:border-[#FFC82C] dark:border-white/15'
    }`;

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12">
      <button
        type="button"
        onClick={onBackToCatalog}
        className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#1E0533] dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali Belanja</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#1E0533] dark:text-white">
          Checkout Pesanan
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Isi data pengiriman dengan lengkap. Pesanan akan dikirim rapi ke WhatsApp {STORE_CONFIG.name}.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Form column */}
        <div className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-white/10 dark:bg-[#260842]">
          <h2 className="text-base font-bold text-[#1E0533] dark:text-white">
            Informasi Penerima
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="checkout-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Nama Lengkap *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className={`h-11 ${inputClass(Boolean(errors.fullName))}`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Nomor WhatsApp / HP *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="Contoh: 081234567890"
                className={`h-11 ${inputClass(Boolean(errors.phone))}`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Alamat Lengkap *
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Nama jalan, nomor rumah, RT/RW, patokan..."
              className={inputClass(Boolean(errors.address))}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.address}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="checkout-city"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Kota / Kecamatan *
              </label>
              <input
                id="checkout-city"
                type="text"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="Contoh: Kebayoran Baru, Jakarta Selatan"
                className={`h-11 ${inputClass(Boolean(errors.city))}`}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.city}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-postal"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Kode Pos (opsional)
              </label>
              <input
                id="checkout-postal"
                type="text"
                inputMode="numeric"
                value={form.postalCode}
                onChange={(e) => updateField('postalCode', e.target.value)}
                placeholder="Contoh: 12180"
                className={`h-11 ${inputClass(false)}`}
              />
            </div>
          </div>

          <fieldset className="pt-2">
            <legend className="mb-3 text-base font-bold text-[#1E0533] dark:text-white">
              Pilih Kurir Pengiriman
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {COURIERS.map((courier) => {
                const active = form.courierId === courier.id;
                return (
                  <label
                    key={courier.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                      active
                        ? 'border-[#FFC82C] bg-[#FFC82C]/6 dark:bg-[#FFC82C]/12'
                        : 'border-slate-200 hover:border-slate-300 dark:border-white/12 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="courier"
                        value={courier.id}
                        checked={active}
                        onChange={() => updateField('courierId', courier.id)}
                        className="mt-1 accent-[#FFC82C]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1E0533] dark:text-white">
                          {courier.name} {courier.service}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {courier.estimatedDays}
                        </p>
                      </div>
                    </div>
                    <span className="tabular-price shrink-0 text-xs font-semibold text-[#1E0533] dark:text-slate-100">
                      {formatRupiah(courier.cost)}
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.courierId && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.courierId}
              </p>
            )}
          </fieldset>

          <div>
            <label
              htmlFor="checkout-notes"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Catatan Pesanan (opsional)
            </label>
            <textarea
              id="checkout-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Misalnya: bungkus kado, tambah bubble wrap, atau tipe HP spesifik."
              className={inputClass(false)}
            />
          </div>
        </div>

        {/* Summary column */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-6 sm:p-7 lg:sticky lg:top-24 dark:border-white/10 dark:bg-[#260842]">
            <h2 className="mb-4 text-base font-bold text-[#1E0533] dark:text-white">
              Ringkasan Pesanan ({totals.itemCount})
            </h2>

            <ul className="divide-y divide-slate-200/70 dark:divide-white/8">
              {items.map((item) => {
                const product = productMap.get(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.colorName}`}
                    className="flex items-center gap-3 py-3"
                  >
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EDE7F6] dark:bg-[#310C54]">
                      <SmartImage
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#1E0533] dark:text-white">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.colorName} · x{item.quantity}
                      </p>
                    </div>
                    <p className="tabular-price shrink-0 text-sm font-semibold text-[#1E0533] dark:text-white">
                      {formatRupiah(product.price * item.quantity)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-white/10">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal produk</span>
                <span className="tabular-price font-medium">
                  {formatRupiah(totals.subtotal)}
                </span>
              </div>
              {totals.savings > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                  <span>Hemat diskon</span>
                  <span className="tabular-price font-medium">
                    -{formatRupiah(totals.savings)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Ongkir ({selectedCourier.name})</span>
                <span className="tabular-price font-medium">
                  {formatRupiah(totals.shippingCost)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-slate-200 pt-3 dark:border-white/10">
                <span className="font-semibold text-[#1E0533] dark:text-white">
                  Total Perkiraan
                </span>
                <span className="tabular-price text-xl font-bold text-[#1E0533] dark:text-white">
                  {formatRupiah(totals.total)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FFC82C] px-5 text-sm font-bold text-[#1E0533] transition-colors hover:bg-[#F5B400]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Pesanan ke WhatsApp</span>
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Tanpa login atau kartu kredit. Pembayaran dikonfirmasi langsung melalui admin WhatsApp.
            </p>
          </div>
        </div>
      </form>
    </section>
  );
}
