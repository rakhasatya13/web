import type {
  CategoryInfo,
  CourierOption,
  FaqItem,
  Product,
  StoreConfig,
  Testimonial,
} from '../types/store';

/**
 * =====================================================================
 * FILE KONFIGURASI & DATA PRODUK TUNGGAL
 * Edit nama toko, nomor WhatsApp, banner promo, dan daftar 24 produk
 * cukup dari file ini saja tanpa menyentuh kode komponen lain.
 * =====================================================================
 */

export const STORE_CONFIG: StoreConfig = {
  // Ganti dengan nama toko Anda, misalnya "RakaTech Store"
  name: 'NEXORA',
  tagline: 'Aksesoris presisi untuk perangkat harian Anda.',
  heroDescription:
    'Dirancang minimalis, tahan lama, dan siap meningkatkan kenyamanan kerja, perjalanan, serta hiburan di setiap gadget.',
  // Ganti dengan nomor WhatsApp Anda (format 628xxxxxxxxxx tanpa spasi/tanda +)
  whatsappNumber: '6281234567890',
  email: 'halo@nexora.id',
  city: 'Jakarta Selatan',
  operatingHours: 'Senin – Sabtu, 09.00 – 21.00 WIB',
  promoTitle: 'Penawaran Akhir Pekan: Hemat hingga 28%',
  promoSubtitle:
    'Pilihan charger GaN, perangkat audio ANC, dan aksesoris meja kerja dengan harga spesial sebelum hitung mundur berakhir.',
  promoCode: 'NEXORAWEEKEND',
  promoDurationHours: 42,
};

export const HERO_IMAGE = '/src/assets/images/hero_optimized.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'hp',
    name: 'Aksesoris HP',
    shortName: 'HP',
    description: 'Casing magnetik, charger GaN, power bank, dan kabel braided.',
    image: '/src/assets/images/cat_hp_opt.jpg',
  },
  {
    id: 'laptop',
    name: 'Laptop & Komputer',
    shortName: 'Laptop',
    description: 'Stand aluminium, keyboard mekanikal, hub USB-C, dan sleeve.',
    image: '/src/assets/images/cat_laptop_opt.jpg',
  },
  {
    id: 'tablet',
    name: 'Tablet',
    shortName: 'Tablet',
    description: 'Stylus aktif, folio magnetik, pelindung layar, dan stand lipat.',
    image: '/src/assets/images/cat_tablet_opt.jpg',
  },
  {
    id: 'smartwatch',
    name: 'Smartwatch',
    shortName: 'Smartwatch',
    description: 'Strap titanium, band olahraga, bumper pelindung, dan dock.',
    image: '/src/assets/images/cat_watch_opt.jpg',
  },
  {
    id: 'audio',
    name: 'Audio',
    shortName: 'Audio',
    description: 'Headphone ANC, earbuds TWS, mikrofon USB-C, dan case audio.',
    image: '/src/assets/images/cat_audio_opt.jpg',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    shortName: 'Gaming',
    description: 'Mouse ultra-ringan, controller nirkabel, cooling pad, dan deskmat.',
    image: '/src/assets/images/products/gaming_controller.jpg',
  },
];

export const COURIERS: CourierOption[] = [
  {
    id: 'jne-reg',
    name: 'JNE',
    service: 'Reguler',
    estimatedDays: '2–3 hari kerja',
    cost: 18000,
  },
  {
    id: 'jnt-ez',
    name: 'J&T Express',
    service: 'EZ',
    estimatedDays: '2–4 hari kerja',
    cost: 16000,
  },
  {
    id: 'sicepat-best',
    name: 'SiCepat',
    service: 'BEST',
    estimatedDays: '1–2 hari kerja',
    cost: 28000,
  },
  {
    id: 'gosend-instant',
    name: 'GoSend / Grab',
    service: 'Instant (Jabodetabek)',
    estimatedDays: 'Tiba hari yang sama',
    cost: 35000,
  },
];

/**
 * 24 PRODUK CONTOH (4 per kategori)
 * Gambar produk diambil dari hasil pemotongan foto studio lokal sehingga ringan dan cepat dimuat.
 */
export const PRODUCTS: Product[] = [
  // ======================== KATEGORI: HP (4) ========================
  {
    id: 'hp-01',
    slug: 'nexora-magsafe-case-matte-navy',
    name: 'NEXORA Shield Case Magnetik Matte',
    category: 'hp',
    price: 289000,
    originalPrice: 369000,
    rating: 4.9,
    reviewCount: 148,
    stock: 24,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Casing tipis berlapis soft-touch matte dengan cincin magnet kuat.',
    description:
      'Dibuat dari polikarbonat kaku yang dilapisi silikon cair matte anti-sidik jari. Cincin magnet neodymium internal mengunci charger dan dompet magnetik secara presisi tanpa menambah beban di saku.',
    images: [
      '/src/assets/images/products/hp_case_navy.jpg',
      '/src/assets/images/products/dark_case.jpg',
      '/src/assets/images/cat_hp_opt.jpg',
    ],
    colors: [
      { name: 'Ungu Gelap', hex: '#1B2A44' },
      { name: 'Hitam Grafit', hex: '#1E2126' },
      { name: 'Oranye Terakota', hex: '#D9641E' },
    ],
    specs: [
      { label: 'Material', value: 'TPU + Polikarbonat Matte + Microfiber dalam' },
      { label: 'Ketebalan', value: '1,9 mm' },
      { label: 'Kekuatan Magnet', value: '12N (Kompatibel MagSafe & Qi2)' },
      { label: 'Perlindungan Jatuh', value: 'Uji jatuh hingga 2 meter' },
    ],
    compatibleDevices: ['iPhone 15 / 15 Pro / 15 Pro Max', 'iPhone 16 / 16 Pro / 16 Pro Max', 'iPhone 14 Series'],
    deviceTags: ['iPhone'],
  },
  {
    id: 'hp-02',
    slug: 'nexora-gan-charger-65w-compact',
    name: 'NEXORA Volt GaN Charger 65W',
    category: 'hp',
    price: 349000,
    originalPrice: 449000,
    rating: 4.9,
    reviewCount: 214,
    stock: 19,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Adaptor daya mini GaN dua port USB-C untuk HP hingga ultrabook.',
    description:
      'Teknologi Gallium Nitride (GaN) generasi terbaru memangkas ukuran charger hingga 45% lebih ringkas dibanding adaptor standar. Dilengkapi kontrol suhu cerdas agar baterai tetap aman saat pengisian cepat semalaman.',
    images: [
      '/src/assets/images/products/hp_charger_gan.jpg',
      '/src/assets/images/products/dark_charger.jpg',
      '/src/assets/images/cat_hp_opt.jpg',
    ],
    colors: [
      { name: 'Hitam Matte', hex: '#161922' },
      { name: 'Putih Kapur', hex: '#EAECEF' },
    ],
    specs: [
      { label: 'Output Maksimal', value: '65W PD 3.0 & PPS' },
      { label: 'Port', value: '2x USB-C, 1x USB-A' },
      { label: 'Berat', value: '112 gram' },
      { label: 'Proteksi', value: 'Over-voltage, over-heat, short-circuit' },
    ],
    compatibleDevices: ['iPhone 15/16', 'Samsung Galaxy S Series', 'Pixel', 'MacBook Air', 'iPad Pro'],
    deviceTags: ['iPhone', 'Android', 'MacBook', 'iPad'],
  },
  {
    id: 'hp-03',
    slug: 'nexora-powerbank-slim-qi2-10000',
    name: 'NEXORA MagCell Power Bank 10.000 mAh',
    category: 'hp',
    price: 459000,
    originalPrice: 549000,
    rating: 4.8,
    reviewCount: 92,
    stock: 14,
    isNew: true,
    isPromo: true,
    shortDescription: 'Power bank aluminium tipis dengan pengisian nirkabel magnetik Qi2.',
    description:
      'Rangka aluminium anodisasi membantu melepas panas lebih baik dibanding power bank plastik biasa. Cukup tempelkan ke bagian belakang ponsel untuk pengisian nirkabel 15W, atau gunakan port USB-C 27W untuk pengisian kabel cepat.',
    images: [
      '/src/assets/images/products/hp_powerbank.jpg',
      '/src/assets/images/cat_hp_opt.jpg',
      '/src/assets/images/products/dark_case.jpg',
    ],
    colors: [
      { name: 'Abu Titanium', hex: '#6E7278' },
      { name: 'Ungu Gelap', hex: '#1B2A44' },
    ],
    specs: [
      { label: 'Kapasitas', value: '10.000 mAh (38,5 Wh)' },
      { label: 'Wireless Output', value: 'Qi2 15W Magnetik' },
      { label: 'USB-C Output', value: '27W PD Fast Charging' },
      { label: 'Ketebalan', value: '13,5 mm' },
    ],
    compatibleDevices: ['iPhone 12–16 Series', 'Android dengan Qi2 / Casing Magnetik'],
    deviceTags: ['iPhone', 'Android'],
  },
  {
    id: 'hp-04',
    slug: 'nexora-braided-usbc-cable-240w',
    name: 'NEXORA Core Kabel USB-C Braided 240W',
    category: 'hp',
    price: 129000,
    rating: 4.8,
    reviewCount: 176,
    stock: 52,
    isNew: true,
    shortDescription: 'Kabel nilon kepang ganda 2 meter dengan kepala aluminium oranye.',
    description:
      'Dirancang untuk tahan lebih dari 25.000 kali tekukan tanpa sobek di bagian leher konektor. Mendukung pengisian daya hingga 240W EPR sehingga aman dipakai mulai dari smartphone hingga laptop kelas berat.',
    images: [
      '/src/assets/images/products/hp_cable_orange.jpg',
      '/src/assets/images/products/dark_cable.jpg',
      '/src/assets/images/cat_hp_opt.jpg',
    ],
    colors: [
      { name: 'Grafit Oranye', hex: '#FF7A1A' },
      { name: 'Hitam Solid', hex: '#1A1C20' },
    ],
    specs: [
      { label: 'Panjang', value: '2 meter (dengan pengikat silikon)' },
      { label: 'Daya Maksimal', value: '240W (48V/5A, Chip E-Marker)' },
      { label: 'Transfer Data', value: '480 Mbps (USB 2.0)' },
      { label: 'Pelindung', value: 'Nilon kepang ganda + ujung aluminium' },
    ],
    compatibleDevices: ['iPhone 15/16', 'Samsung S/Tab', 'MacBook', 'iPad USB-C', 'Laptop Windows'],
    deviceTags: ['iPhone', 'Android', 'MacBook', 'Windows', 'iPad'],
  },

  // ======================== KATEGORI: LAPTOP / KOMPUTER (4) ========================
  {
    id: 'lp-01',
    slug: 'nexora-ergo-laptop-stand-alloy',
    name: 'NEXORA Elevation Stand Laptop Aluminium',
    category: 'laptop',
    price: 389000,
    originalPrice: 469000,
    rating: 4.9,
    reviewCount: 129,
    stock: 16,
    isBestSeller: true,
    shortDescription: 'Penyangga aluminium solid 4 mm dengan sirkulasi udara terbuka.',
    description:
      'Mengangkat layar laptop setinggi 15 cm agar sejajar dengan pandangan mata dan mengurangi pegal di leher. Bantalan silikon anti-selip menjaga bodi laptop tetap bebas gores serta rapi untuk menyimpan keyboard di bawahnya.',
    images: [
      '/src/assets/images/products/laptop_stand.jpg',
      '/src/assets/images/cat_laptop_opt.jpg',
    ],
    colors: [
      { name: 'Perak Aluminium', hex: '#C7CCD1' },
      { name: 'Abu Gelap', hex: '#4B525C' },
    ],
    specs: [
      { label: 'Material', value: 'Aluminium Alloy CNC 4 mm' },
      { label: 'Beban Maksimal', value: '10 kg' },
      { label: 'Tinggi Angkat', value: '15,2 cm' },
      { label: 'Ukuran Laptop', value: '11 hingga 17 inci' },
    ],
    compatibleDevices: ['MacBook Air / Pro 13–16"', 'Laptop Windows 11–17"', 'ThinkPad / XPS / ROG'],
    deviceTags: ['MacBook', 'Windows'],
  },
  {
    id: 'lp-02',
    slug: 'nexora-mechanical-keyboard-75-wireless',
    name: 'NEXORA Tactile 75 Keyboard Mekanikal',
    category: 'laptop',
    price: 1190000,
    originalPrice: 1450000,
    rating: 4.9,
    reviewCount: 84,
    stock: 9,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Layout 75% nirkabel dengan gasket mount lembut dan tombol Esc oranye.',
    description:
      'Menghadirkan pengalaman mengetik mantap dengan suara dalam yang tenang berkat lapisan peredam poron. Terhubung ke hingga 3 perangkat sekaligus lewat Bluetooth 5.2, dongle 2.4GHz, atau kabel USB-C.',
    images: [
      '/src/assets/images/products/laptop_keyboard.jpg',
      '/src/assets/images/cat_laptop_opt.jpg',
    ],
    colors: [
      { name: 'Arang Oranye', hex: '#2A2F38' },
      { name: 'Abu Kabut', hex: '#AEB5BE' },
    ],
    specs: [
      { label: 'Layout', value: '75% (82 tombol, hot-swappable)' },
      { label: 'Koneksi', value: 'Bluetooth 5.2 / 2.4GHz / USB-C' },
      { label: 'Baterai', value: '4.000 mAh (hingga 180 jam)' },
      { label: 'Keycaps', value: 'PBT Double-Shot matte' },
    ],
    compatibleDevices: ['macOS', 'Windows 10/11', 'iPadOS', 'Android'],
    deviceTags: ['MacBook', 'Windows', 'iPad', 'Android'],
  },
  {
    id: 'lp-03',
    slug: 'nexora-usbc-hub-8in1-alloy',
    name: 'NEXORA Bridge Hub USB-C 8-in-1',
    category: 'laptop',
    price: 499000,
    rating: 4.8,
    reviewCount: 103,
    stock: 21,
    isNew: true,
    shortDescription: 'Ekspansi 8 port lengkap: HDMI 4K 60Hz, USB 3.2, SD, dan PD 100W.',
    description:
      'Solusi ringkas bagi laptop modern dengan port terbatas. Casing aluminium anodisasi menjaga suhu tetap stabil saat memindahkan video 4K atau file foto RAW dari kartu SD berkecepatan tinggi.',
    images: [
      '/src/assets/images/products/laptop_hub.jpg',
      '/src/assets/images/cat_laptop_opt.jpg',
    ],
    colors: [
      { name: 'Abu Angkasa', hex: '#545B66' },
      { name: 'Ungu Gelap', hex: '#1B2A44' },
    ],
    specs: [
      { label: 'Output Video', value: 'HDMI 2.0 hingga 4K @ 60Hz' },
      { label: 'Port Data', value: '3x USB-A 3.2, 1x USB-C Data, SD & microSD' },
      { label: 'Pass-through Daya', value: 'USB-C PD hingga 100W' },
      { label: 'Jaringan', value: 'Gigabit Ethernet RJ45' },
    ],
    compatibleDevices: ['MacBook Air / Pro', 'Laptop Windows USB-C / Thunderbolt', 'iPad Pro / Air'],
    deviceTags: ['MacBook', 'Windows', 'iPad'],
  },
  {
    id: 'lp-04',
    slug: 'nexora-sleeve-water-resistant-14',
    name: 'NEXORA Transit Sleeve Laptop 14–16"',
    category: 'laptop',
    price: 329000,
    rating: 4.7,
    reviewCount: 67,
    stock: 27,
    shortDescription: 'Tas sleeve tahan percikan air dengan saku depan magnetik tersembunyi.',
    description:
      'Bagian luar memakai kain nilon daur ulang bertekstur rapi yang menolak percikan air hujan ringan. Lapisan interior berbulu halus melindungi sudut laptop dari benturan selama komuter harian.',
    images: [
      '/src/assets/images/products/laptop_sleeve.jpg',
      '/src/assets/images/cat_laptop_opt.jpg',
    ],
    colors: [
      { name: 'Ungu Gelap', hex: '#16243B' },
      { name: 'Hitam Slate', hex: '#23262C' },
    ],
    specs: [
      { label: 'Kain Luar', value: 'Nilon daur ulang water-repellent 900D' },
      { label: 'Interior', value: 'Busa EVA 5 mm + beludru halus' },
      { label: 'Penutup', value: 'Flap magnetik tanpa resleting tajam' },
      { label: 'Ukuran Tersedia', value: '14 inci & 16 inci' },
    ],
    compatibleDevices: ['MacBook Air 13–15"', 'MacBook Pro 14–16"', 'Laptop 13–16 inci'],
    deviceTags: ['MacBook', 'Windows'],
  },

  // ======================== KATEGORI: TABLET (4) ========================
  {
    id: 'tb-01',
    slug: 'nexora-folio-magnetic-tablet-case',
    name: 'NEXORA Folio Case Magnetik Lipat',
    category: 'tablet',
    price: 349000,
    originalPrice: 419000,
    rating: 4.8,
    reviewCount: 74,
    stock: 18,
    isPromo: true,
    shortDescription: 'Penutup magnetik tipis dengan 3 sudut lipat dan slot stylus.',
    description:
      'Menempel instan tanpa rangka samping tebal sehingga bobot tablet tetap ringan dibawa seharian. Mendukung fitur auto wake/sleep saat penutup dibuka maupun ditutup.',
    images: [
      '/src/assets/images/products/tablet_folio.jpg',
      '/src/assets/images/cat_tablet_opt.jpg',
    ],
    colors: [
      { name: 'Abu Arang', hex: '#2B313B' },
      { name: 'Ungu Gelap', hex: '#16243B' },
    ],
    specs: [
      { label: 'Material', value: 'Kulit PU Matte + Microfiber' },
      { label: 'Sudut Lipat', value: '30° menulis, 60° & 70° menonton' },
      { label: 'Fitur', value: 'Auto Wake / Sleep + Flap stylus' },
      { label: 'Berat', value: '215 gram' },
    ],
    compatibleDevices: ['iPad Air 11" / 13"', 'iPad Pro 11" / 13"', 'iPad Gen 10'],
    deviceTags: ['iPad'],
  },
  {
    id: 'tb-02',
    slug: 'nexora-active-stylus-palm-rejection',
    name: 'NEXORA Note Stylus Aktif Presisi',
    category: 'tablet',
    price: 279000,
    originalPrice: 349000,
    rating: 4.8,
    reviewCount: 118,
    stock: 31,
    isBestSeller: true,
    shortDescription: 'Stylus anti-jeda dengan palm rejection, tilt sensitivity, dan USB-C.',
    description:
      'Tulis catatan kuliah dan buat sketsa digital tanpa tangan mengambang berkat teknologi palm rejection akurat. Pengisian daya penuh hanya 25 menit untuk penggunaan aktif hingga 12 jam.',
    images: [
      '/src/assets/images/products/tablet_stylus.jpg',
      '/src/assets/images/cat_tablet_opt.jpg',
    ],
    colors: [
      { name: 'Putih Matte', hex: '#F0F2F5' },
      { name: 'Hitam Grafit', hex: '#22262E' },
    ],
    specs: [
      { label: 'Ujung Pena', value: 'POM 1,5 mm (termasuk 2 cadangan)' },
      { label: 'Daya Tahan Baterai', value: '12 jam aktif' },
      { label: 'Pengisian', value: 'USB-C Fast Charge (25 menit)' },
      { label: 'Sensor', value: 'Kemiringan (tilt) & palm rejection' },
    ],
    compatibleDevices: ['iPad 2018 ke atas', 'iPad Air', 'iPad Pro', 'iPad Mini 5/6'],
    deviceTags: ['iPad'],
  },
  {
    id: 'tb-03',
    slug: 'nexora-foldable-tablet-stand-360',
    name: 'NEXORA Pivot Stand Tablet Aluminium',
    category: 'tablet',
    price: 239000,
    rating: 4.9,
    reviewCount: 81,
    stock: 22,
    isNew: true,
    shortDescription: 'Engsel ganda kokoh yang bisa dilipat rata seukuran buku catatan.',
    description:
      'Ideal untuk rapat video, menggambar, atau membaca resep di meja. Engsel baja presisi menahan tekanan saat layar tablet ditekan menggunakan stylus tanpa turun sendiri.',
    images: [
      '/src/assets/images/products/tablet_stand.jpg',
      '/src/assets/images/cat_tablet_opt.jpg',
    ],
    colors: [
      { name: 'Perak Aluminium', hex: '#D0D4D9' },
      { name: 'Abu Gelap', hex: '#4B525C' },
    ],
    specs: [
      { label: 'Material', value: 'Aluminium Alloy + Engsel baja karbon' },
      { label: 'Ukuran Perangkat', value: 'Tablet 7–13 inci & smartphone' },
      { label: 'Berat', value: '320 gram' },
      { label: 'Dimensi Terlipat', value: '150 x 120 x 22 mm' },
    ],
    compatibleDevices: ['iPad', 'Samsung Galaxy Tab', 'Xiaomi Pad', 'Smartphone'],
    deviceTags: ['iPad', 'Android Tablet', 'iPhone', 'Android'],
  },
  {
    id: 'tb-04',
    slug: 'nexora-paperfeel-screen-protector',
    name: 'NEXORA Sketch Pelindung Layar Paper-Feel',
    category: 'tablet',
    price: 159000,
    rating: 4.7,
    reviewCount: 64,
    stock: 46,
    shortDescription: 'Tekstur halus seperti kertas untuk menggambar dan menulis tanpa silau.',
    description:
      'Mengurangi pantulan lampu ruangan sekaligus memberi gesekan alami bagi ujung stylus agar tulisan tangan lebih rapi. Dipasang mudah tanpa gelembung berkat bingkai bantu pemasangan.',
    images: [
      '/src/assets/images/cat_tablet_opt.jpg',
      '/src/assets/images/products/tablet_folio.jpg',
    ],
    colors: [{ name: 'Matte Bening', hex: '#E3E7EC' }],
    specs: [
      { label: 'Tekstur', value: 'Micro-matte anti-glare' },
      { label: 'Ketebalan', value: '0,15 mm' },
      { label: 'Pemasangan', value: 'Perekat statis ramah dilepas ulang' },
      { label: 'Isi Paket', value: '1x Pelindung layar + kit pembersih' },
    ],
    compatibleDevices: ['iPad Air 11" / 13"', 'iPad Pro 11" / 13"', 'Galaxy Tab S9'],
    deviceTags: ['iPad', 'Android Tablet'],
  },

  // ======================== KATEGORI: SMARTWATCH (4) ========================
  {
    id: 'sw-01',
    slug: 'nexora-titanium-link-watch-strap',
    name: 'NEXORA Forged Strap Titanium Link',
    category: 'smartwatch',
    price: 649000,
    originalPrice: 799000,
    rating: 4.9,
    reviewCount: 58,
    stock: 11,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Tali rantai titanium brushed dengan pengunci kupu-kupu presisi.',
    description:
      'Menyulap tampilan smartwatch Anda menjadi jam tangan formal yang kokoh namun ringan di pergelangan. Setiap mata rantai mudah disesuaikan ukurannya menggunakan alat pelepas pin yang disertakan.',
    images: [
      '/src/assets/images/products/watch_titanium.jpg',
      '/src/assets/images/products/dark_strap.jpg',
      '/src/assets/images/cat_watch_opt.jpg',
    ],
    colors: [
      { name: 'Titanium Alami', hex: '#9A9D9E' },
      { name: 'Grafit Gelap', hex: '#34383F' },
    ],
    specs: [
      { label: 'Material', value: 'Grade 2 Brushed Titanium' },
      { label: 'Clasp', value: 'Butterfly deployment stainless steel' },
      { label: 'Ukuran Lug', value: '41/42 mm & 44/45/46/49 mm' },
      { label: 'Ketahanan Air', value: 'Tahan keringat & cipratan air' },
    ],
    compatibleDevices: ['Apple Watch Series 7–10', 'Apple Watch Ultra / Ultra 2'],
    deviceTags: ['Apple Watch'],
  },
  {
    id: 'sw-02',
    slug: 'nexora-sport-fluoroelastomer-band',
    name: 'NEXORA Active Band Fluoroelastomer',
    category: 'smartwatch',
    price: 189000,
    rating: 4.8,
    reviewCount: 141,
    stock: 38,
    isNew: true,
    shortDescription: 'Strap olahraga lembut anti-keringat dengan aksen oranye khas.',
    description:
      'Menggunakan karet fluoroelastomer padat yang halus di kulit, lentur saat lari maupun berenang, serta tidak mudah berubah warna. Pengunci pin baja memastikan jam tidak terlepas saat aktivitas intens.',
    images: [
      '/src/assets/images/products/watch_sport_orange.jpg',
      '/src/assets/images/cat_watch_opt.jpg',
    ],
    colors: [
      { name: 'Oranye Signal', hex: '#D9641E' },
      { name: 'Ungu Gelap', hex: '#1B2A44' },
      { name: 'Hitam Solid', hex: '#1A1C20' },
    ],
    specs: [
      { label: 'Material', value: 'Fluoroelastomer densitas tinggi' },
      { label: 'Pin Pengunci', value: 'Stainless Steel 316L matte' },
      { label: 'Ukuran Lug', value: '41/42 mm & 44/45/46/49 mm' },
      { label: 'Lingkar Tangan', value: '130 – 210 mm' },
    ],
    compatibleDevices: ['Apple Watch SE / Series 6–10', 'Apple Watch Ultra'],
    deviceTags: ['Apple Watch'],
  },
  {
    id: 'sw-03',
    slug: 'nexora-magnetic-watch-charging-dock',
    name: 'NEXORA Puck Dock Charger Magnetik',
    category: 'smartwatch',
    price: 259000,
    rating: 4.8,
    reviewCount: 79,
    stock: 20,
    shortDescription: 'Dudukkan charger jam berbalut aluminium matte dengan kabel braided.',
    description:
      'Bobot dasar yang terukur membuat dok ini tidak ikut terangkat saat jam diambil di pagi hari. Permukaan cekung halus menjaga bodi belakang keramik jam tetap bebas baret halus.',
    images: [
      '/src/assets/images/products/watch_dock.jpg',
      '/src/assets/images/cat_watch_opt.jpg',
    ],
    colors: [
      { name: 'Ungu Gelap', hex: '#1E2E4A' },
      { name: 'Hitam Arang', hex: '#1D2026' },
    ],
    specs: [
      { label: 'Output Daya', value: '5W Fast Charge Smartwatch' },
      { label: 'Panjang Kabel', value: '1,2 meter USB-C Braided' },
      { label: 'Basis', value: 'Aluminium berbobot + karet anti-selip' },
      { label: 'Sertifikasi', value: 'Perlindungan suhu & arus berlebih' },
    ],
    compatibleDevices: ['Apple Watch Series 4–10', 'Apple Watch SE', 'Apple Watch Ultra'],
    deviceTags: ['Apple Watch'],
  },
  {
    id: 'sw-04',
    slug: 'nexora-matte-watch-bumper-case',
    name: 'NEXORA Armor Bumper Smartwatch Matte',
    category: 'smartwatch',
    price: 119000,
    rating: 4.7,
    reviewCount: 96,
    stock: 44,
    shortDescription: 'Bingkai pelindung tipis anti-bentur tanpa mengganggu sensitivitas crown.',
    description:
      'Melindungi sisi bodi jam dari gesekan dinding atau peralatan olahraga dengan desain pas presisi. Tetap nyaman dipakai bersama strap titanium maupun sport band tanpa perlu melepas strap.',
    images: [
      '/src/assets/images/products/watch_bumper.jpg',
      '/src/assets/images/cat_watch_opt.jpg',
    ],
    colors: [
      { name: 'Abu Titanium', hex: '#63686E' },
      { name: 'Hitam Matte', hex: '#1E2126' },
    ],
    specs: [
      { label: 'Material', value: 'Polikarbonat keras bertekstur matte' },
      { label: 'Ketebalan Sisi', value: '1,1 mm' },
      { label: 'Akses Tombol', value: 'Potongan presisi crown & speaker' },
      { label: 'Ukuran Tersedia', value: '41/45 mm & 49 mm Ultra' },
    ],
    compatibleDevices: ['Apple Watch Series 8–10', 'Apple Watch Ultra 1/2'],
    deviceTags: ['Apple Watch'],
  },

  // ======================== KATEGORI: AUDIO (4) ========================
  {
    id: 'au-01',
    slug: 'nexora-studio-anc-headphones',
    name: 'NEXORA Aether Headphone Wireless ANC',
    category: 'audio',
    price: 1490000,
    originalPrice: 1890000,
    rating: 4.9,
    reviewCount: 162,
    stock: 8,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Headphone over-ear peredam bising aktif hingga 42 dB dengan baterai 50 jam.',
    description:
      'Driver dinamis 40 mm berbalut diafragma komposit menghasilkan bass rapat, vokal jernih, serta panggung suara lapang. Bantal telinga memory foam berlapis kulit protein menjaga kenyamanan saat dipakai berjam-jam di pesawat maupun kantor.',
    images: [
      '/src/assets/images/products/audio_headphone.jpg',
      '/src/assets/images/products/dark_headphone.jpg',
      '/src/assets/images/cat_audio_opt.jpg',
    ],
    colors: [
      { name: 'Hitam Grafit', hex: '#1E2228' },
      { name: 'Perak Hangat', hex: '#C8C5BE' },
    ],
    specs: [
      { label: 'Driver', value: '40 mm Dynamic Neodymium' },
      { label: 'Peredam Bising', value: 'Hybrid ANC hingga 42 dB + Mode Transparan' },
      { label: 'Baterai', value: '50 jam (ANC off) / 38 jam (ANC on)' },
      { label: 'Konektivitas', value: 'Bluetooth 5.3 Multipoint + Kabel 3,5 mm' },
    ],
    compatibleDevices: ['iPhone', 'Android', 'MacBook', 'Windows', 'iPad'],
    deviceTags: ['Universal', 'iPhone', 'Android', 'MacBook', 'Windows'],
  },
  {
    id: 'au-02',
    slug: 'nexora-tws-anc-pro-earbuds',
    name: 'NEXORA Pulse TWS Earbuds ANC',
    category: 'audio',
    price: 679000,
    originalPrice: 799000,
    rating: 4.8,
    reviewCount: 134,
    stock: 23,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Earbuds mungil peredam bising dengan 6 mikrofon jernih untuk panggilan.',
    description:
      'Wadah pengisi daya matte kompak mudah masuk ke saku koin. Mendukung pengisian nirkabel Qi, mode latensi rendah 55 ms untuk video maupun game kasual, serta sertifikasi IPX5 tahan keringat.',
    images: [
      '/src/assets/images/products/audio_tws.jpg',
      '/src/assets/images/cat_audio_opt.jpg',
    ],
    colors: [
      { name: 'Hitam Matte', hex: '#181B20' },
      { name: 'Putih Batu', hex: '#E6E8EC' },
    ],
    specs: [
      { label: 'Daya Tahan Baterai', value: '7 jam (earbuds) + 28 jam (casing)' },
      { label: 'Ketahanan Air', value: 'IPX5 tahan keringat & gerimis' },
      { label: 'Mikrofon', value: '6x Mic ENC peredam angin' },
      { label: 'Codec Audio', value: 'AAC & SBC' },
    ],
    compatibleDevices: ['iPhone', 'Android', 'Laptop', 'Tablet'],
    deviceTags: ['Universal', 'iPhone', 'Android'],
  },
  {
    id: 'au-03',
    slug: 'nexora-dark-edition-studio-monitor',
    name: 'NEXORA Monolith Headphone Studio Gelap',
    category: 'audio',
    price: 1790000,
    rating: 4.9,
    reviewCount: 47,
    stock: 6,
    isNew: true,
    shortDescription: 'Edisi khusus rangka aluminium anodized hitam untuk audio presisi.',
    description:
      'Dikalibrasi untuk karakter suara netral yang disukai editor video, podcaster, maupun pendengar hi-fi. Lengkungan headband berbahan kain rajut menyebarkan beban secara merata tanpa menekan puncak kepala.',
    images: [
      '/src/assets/images/products/dark_headphone.jpg',
      '/src/assets/images/products/audio_headphone.jpg',
    ],
    colors: [{ name: 'Obsidian Matte', hex: '#0F141D' }],
    specs: [
      { label: 'Driver', value: '45 mm Planar-inspired Composite' },
      { label: 'Impedansi', value: '32 Ohm' },
      { label: 'Respons Frekuensi', value: '10 Hz – 40 kHz (Hi-Res)' },
      { label: 'Aksesoris', value: 'Hardcase travel + kabel USB-C lossless' },
    ],
    compatibleDevices: ['MacBook', 'Windows PC', 'iPhone', 'Android', 'Audio Interface'],
    deviceTags: ['Universal', 'MacBook', 'Windows'],
  },
  {
    id: 'au-04',
    slug: 'nexora-tws-protective-case-shell',
    name: 'NEXORA Shell Case Pelindung Earbuds',
    category: 'audio',
    price: 149000,
    rating: 4.7,
    reviewCount: 89,
    stock: 35,
    shortDescription: 'Casing silikon matte anti-gores dengan pengait carabiner hitam.',
    description:
      'Melindungi wadah earbuds favorit Anda dari benturan ringan di dalam tas. Bagian bawah dilengkapi penutup debu untuk port pengisian daya dan tetap mendukung pengisian daya nirkabel.',
    images: [
      '/src/assets/images/products/audio_tws.jpg',
      '/src/assets/images/products/hp_case_navy.jpg',
    ],
    colors: [
      { name: 'Hitam Solid', hex: '#1B1D22' },
      { name: 'Ungu Gelap', hex: '#1B2A44' },
      { name: 'Oranye Bata', hex: '#C85B1C' },
    ],
    specs: [
      { label: 'Material', value: 'Silikon matte 2 mm + carabiner alloy' },
      { label: 'Kompatibel Wireless Charge', value: 'Ya' },
      { label: 'Indikator LED', value: 'Tetap terlihat jelas' },
      { label: 'Berat', value: '24 gram' },
    ],
    compatibleDevices: ['AirPods Pro 2', 'NEXORA Pulse TWS'],
    deviceTags: ['iPhone', 'Universal'],
  },

  // ======================== KATEGORI: GAMING (4) ========================
  {
    id: 'gm-01',
    slug: 'nexora-ultralight-wireless-gaming-mouse',
    name: 'NEXORA Apex-Lite Mouse Gaming 52g',
    category: 'gaming',
    price: 699000,
    originalPrice: 879000,
    rating: 4.9,
    reviewCount: 156,
    stock: 13,
    isBestSeller: true,
    isPromo: true,
    shortDescription: 'Mouse ergonomis super ringan 52 gram dengan sensor PAW3395 dan scroll oranye.',
    description:
      'Dirancang untuk manuver cepat tanpa rasa lelah di pergelangan tangan. Switch optikal responsif menghilangkan risiko double-click serta dilengkapi kaki PTFE murni agar meluncur halus di segala deskmat.',
    images: [
      '/src/assets/images/products/gaming_mouse.jpg',
      '/src/assets/images/cat_audio_opt.jpg',
    ],
    colors: [
      { name: 'Biru Gelap Oranye', hex: '#1C283C' },
      { name: 'Putih Matte', hex: '#EDF0F4' },
    ],
    specs: [
      { label: 'Berat', value: '52 gram (tanpa lubang)' },
      { label: 'Sensor', value: 'Optikal 26.000 DPI, 650 IPS' },
      { label: 'Polling Rate', value: '1.000 Hz (dongle 2,4GHz & kabel)' },
      { label: 'Baterai', value: 'Hingga 80 jam pemakaian' },
    ],
    compatibleDevices: ['Windows PC', 'macOS', 'Laptop Gaming'],
    deviceTags: ['PC/Console', 'Windows', 'MacBook'],
  },
  {
    id: 'gm-02',
    slug: 'nexora-wireless-gamepad-controller',
    name: 'NEXORA Vector Controller Nirkabel Pro',
    category: 'gaming',
    price: 549000,
    originalPrice: 649000,
    rating: 4.8,
    reviewCount: 109,
    stock: 17,
    isNew: true,
    isPromo: true,
    shortDescription: 'Gamepad multi-platform dengan joystick Hall Effect bebas drift.',
    description:
      'Analog stick dan trigger magnetik Hall Effect menjamin presisi tinggi dan umur pakai jauh lebih panjang. Pegangan bertekstur halus membuat sesi bermain panjang di PC, tablet, atau HP terasa mantap.',
    images: [
      '/src/assets/images/products/gaming_controller.jpg',
      '/src/assets/images/cat_audio_opt.jpg',
    ],
    colors: [
      { name: 'Abu Grafit', hex: '#383E46' },
      { name: 'Hitam Solid', hex: '#181A1F' },
    ],
    specs: [
      { label: 'Analog Stick', value: 'Hall Effect Magnetic (Anti-drift)' },
      { label: 'Koneksi', value: 'Bluetooth / 2,4GHz Dongle / USB-C' },
      { label: 'Getaran', value: 'Dual asymmetric rumble motor' },
      { label: 'Baterai', value: '1.000 mAh (hingga 22 jam)' },
    ],
    compatibleDevices: ['Windows PC', 'Nintendo Switch', 'Android', 'iPhone / iPad'],
    deviceTags: ['PC/Console', 'Windows', 'Android', 'iPhone', 'iPad'],
  },
  {
    id: 'gm-03',
    slug: 'nexora-cordura-deskmat-xl',
    name: 'NEXORA Glide Deskmat Cordura XL',
    category: 'gaming',
    price: 249000,
    rating: 4.8,
    reviewCount: 72,
    stock: 29,
    shortDescription: 'Alas meja 90 x 40 cm tahan air dengan permukaan cepat & terkendali.',
    description:
      'Tenunan serat Cordura asli memberikan keseimbangan ideal antara luncuran cepat dan kontrol henti yang akurat. Jahitan tepi rendah rata tidak menggesek lengan saat digunakan bermain maupun bekerja.',
    images: [
      '/src/assets/images/products/laptop_keyboard.jpg',
      '/src/assets/images/products/gaming_mouse.jpg',
    ],
    colors: [
      { name: 'Ungu Gelap', hex: '#152033' },
      { name: 'Hitam Arang', hex: '#1E2126' },
    ],
    specs: [
      { label: 'Dimensi', value: '900 x 400 x 4 mm' },
      { label: 'Permukaan', value: 'Kain Cordura anti-air & mudah dibersihkan' },
      { label: 'Alas Bawah', value: 'Karet alam berpola anti-geser' },
      { label: 'Jahitan Tepi', value: 'Flat-stitched sub-surface' },
    ],
    compatibleDevices: ['Semua setup PC, laptop, dan keyboard mekanikal'],
    deviceTags: ['PC/Console', 'Windows', 'MacBook'],
  },
  {
    id: 'gm-04',
    slug: 'nexora-laptop-gaming-cooling-stand',
    name: 'NEXORA Aero Cooling Stand Laptop',
    category: 'gaming',
    price: 429000,
    rating: 4.7,
    reviewCount: 54,
    stock: 15,
    shortDescription: 'Stand kokoh berventilasi lega dengan pendingin senyap untuk sesi gaming.',
    description:
      'Desain kisi terbuka memaksimalkan aliran udara dingin dari bawah laptop saat bermain game berat atau merender video. Sudut kemiringan dapat diatur untuk menjaga posisi tangan tetap ergonomis.',
    images: [
      '/src/assets/images/products/laptop_stand.jpg',
      '/src/assets/images/cat_laptop_opt.jpg',
    ],
    colors: [
      { name: 'Perak Matte', hex: '#C2C7CE' },
      { name: 'Abu Gelap', hex: '#3D434D' },
    ],
    specs: [
      { label: 'Ukuran Laptop', value: '13 hingga 17,3 inci' },
      { label: 'Material', value: 'Aluminium penghantar panas + bantalan silikon' },
      { label: 'Sudut Kemiringan', value: '6 tingkat pengaturan' },
      { label: 'Kapasitas Beban', value: 'Hingga 12 kg' },
    ],
    compatibleDevices: ['Laptop Gaming 13–17"', 'MacBook Pro 16"', 'Workstation'],
    deviceTags: ['PC/Console', 'Windows', 'MacBook'],
  },
];

/**
 * TESTIMONI CONTOH (ditandai jelas sebagai contoh di antarmuka)
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dimas Prasetyo',
    role: 'Product Designer',
    city: 'Bandung',
    productName: 'NEXORA Tactile 75 Keyboard Mekanikal',
    quote:
      'Awalnya ragu karena beralih dari keyboard full-size, tapi layout 75% dan suara ketiknya sangat halus. Meja kerja jadi jauh lebih lega.',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Nadia Kusuma',
    role: 'Marketing Lead',
    city: 'Jakarta',
    productName: 'NEXORA Volt GaN Charger 65W',
    quote:
      'Dulu harus bawa dua adaptor saat dinas luar kota. Sekarang cukup satu charger ini untuk mengisi HP dan MacBook sekaligus tanpa panas berlebih.',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Rizky Mahendra',
    role: 'Mahasiswa Informatika',
    city: 'Yogyakarta',
    productName: 'NEXORA Aether Headphone Wireless ANC',
    quote:
      'Dipakai belajar di kafe yang ramai tetap fokus berkat peredam bisingnya. Baterai awet seminggu dan pengemasan pengiriman juga rapi.',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana cara memesan produk di toko ini?',
    answer:
      'Pilih produk dan varian warna yang diinginkan, klik Tambah ke Keranjang, lalu buka panel keranjang dan lanjut ke Checkout. Setelah mengisi nama, alamat, dan pilihan kurir, pesan pesanan akan tersusun otomatis dan siap dikirim ke WhatsApp admin kami.',
  },
  {
    id: 'faq-2',
    question: 'Apakah produk memiliki garansi?',
    answer:
      'Ya, seluruh produk elektronik (charger, power bank, hub, keyboard, audio, mouse, dan controller) dilindungi garansi tukar baru 12 bulan untuk kerusakan pabrik. Casing, strap, dan sleeve mendapat garansi cacat produksi 30 hari.',
  },
  {
    id: 'faq-3',
    question: 'Berapa lama waktu pengiriman pesanan?',
    answer:
      'Pesanan yang dikonfirmasi sebelum pukul 15.00 WIB dikirim di hari kerja yang sama dari gudang Jakarta Selatan. Estimasi tiba 1–2 hari kerja untuk SiCepat BEST, 2–4 hari untuk reguler, dan hari yang sama untuk GoSend/Grab Instant area Jabodetabek.',
  },
  {
    id: 'faq-4',
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer:
      'Setelah pesanan terkirim ke WhatsApp, tim kami akan mengonfirmasi stok dan mengirimkan detail pembayaran melalui transfer bank (BCA/Mandiri/BNI) atau QRIS tanpa biaya tambahan.',
  },
  {
    id: 'faq-5',
    question: 'Apakah keranjang dan wishlist saya tetap tersimpan jika halaman ditutup?',
    answer:
      'Ya, baik isi keranjang belanja maupun daftar produk favorit (wishlist) disimpan otomatis di penyimpanan browser Anda tanpa perlu login atau membuat akun.',
  },
];
