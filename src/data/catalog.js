/**
 * SUMBER DATA UTAMA: semua harga, nomor WhatsApp, dan info perusahaan ada di sini.
 * Komponen JSX tidak menyimpan angka apa pun; cukup ubah file ini.
 * Baris bertanda "GANTI" masih berisi data contoh.
 */

// Nomor WhatsApp bisnis, format internasional tanpa "+", spasi, atau 0 di depan.
// Contoh: 0812-3456-789 ditulis 628123456789
export const WHATSAPP_NUMBER = '6285886666212'

export const COMPANY_INFO = {
  name: 'KusByteVibe Solutions',
  shortName: 'KusByteVibe',
  wordmark: ['Kus', 'Byte', 'Vibe'], // tiga bagian nama dengan warna berbeda, mengikuti logo
  tagline: 'IT & Network Solutions',
  description:
    'Jasa pembuatan website, toko online, dan aplikasi kustom, plus instalasi jaringan MikroTik dan Cisco, Wi-Fi, dan CCTV. Satu tim, dari kode sampai kabel.',
  siteUrl: 'https://www.kusbytevibe.my.id', // tanpa garis miring di akhir
  email: 'prihandana99@gmail.com',
  phoneDisplay: '0858-8666-6212', // samakan dengan WHATSAPP_NUMBER
  webArea: 'Seluruh Indonesia', // website dan aplikasi, dikerjakan online
  siteArea: 'Jabodetabek', // instalasi dan survei lokasi
  // Kota di siteArea. Tampil di footer dan dibaca Google (JSON-LD) untuk pencarian "terdekat".
  cities: ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Tangerang Selatan', 'Bekasi'],
  region: 'DKI Jakarta', // GANTI: provinsi, dipakai di JSON-LD
  hours: 'Senin–Minggu, 24 jam', // ubah juga hoursSchema di bawah
  hoursSchema: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
}

export const CATEGORY_LABELS = {
  web: 'Web & App',
  infra: 'MikroTik, Cisco & CCTV',
}

// `icon` adalah nama ikon yang didaftarkan di src/components/ui/ServiceIcon.jsx
export const SERVICES = {
  web: [
    {
      id: 'compro',
      icon: 'globe',
      title: 'Website Company Profile & Landing Page',
      description: 'Halaman yang cepat dibuka di HP, mudah ditemukan di Google, dan mengarahkan pengunjung untuk menghubungi Anda.',
      tags: ['React / Next.js', 'SEO Ready', 'High Speed'],
    },
    {
      id: 'ecommerce',
      icon: 'cart',
      title: 'Toko Online & E-Commerce Otomatis',
      description: 'Pesanan, pembayaran, stok, dan ongkir berjalan sendiri. Tidak perlu lagi rekap manual dari chat.',
      tags: ['QRIS / VA Payment', 'Manajemen Stok', 'Cek Ongkir'],
    },
    {
      id: 'webapp',
      icon: 'dashboard',
      title: 'Sistem Informasi & Web App Kustom',
      description: 'Kasir, inventaris, HR, atau dashboard yang mengikuti alur kerja tim Anda, bukan sebaliknya.',
      tags: ['ERP / POS / HRIS', 'REST API', 'Role Access'],
    },
    {
      id: 'cloud',
      icon: 'cloud',
      title: 'Cloud Server, VPS & Maintenance',
      description: 'Server dipantau, dicadangkan, dan diperbarui rutin supaya website Anda tetap aman dan bisa diakses.',
      tags: ['24/7 Uptime', 'SSL Security', 'Auto Backup'],
    },
  ],
  infra: [
    {
      id: 'mikrotik',
      icon: 'router',
      title: 'Konfigurasi Router MikroTik Enterprise',
      description: 'Dua ISP atau lebih bekerja bersama. Satu putus, koneksi pindah otomatis dan kasir tetap jalan.',
      tags: ['Load Balance Multi-ISP', 'Failover', 'Anti-Lag Queue'],
    },
    {
      id: 'cisco',
      icon: 'network',
      title: 'Konfigurasi Switch & Router Cisco',
      description: 'Jaringan kantor bertingkat, kampus, atau pabrik dibagi per divisi, dengan akses yang diatur dan jalur cadangan antar-switch.',
      tags: ['Switch Catalyst', 'VLAN & Inter-VLAN Routing', 'ACL & Port Security'],
    },
    {
      id: 'hotspot',
      icon: 'wifi',
      title: 'Sistem Hotspot Voucher & Wi-Fi Publik',
      description: 'Tamu masuk lewat halaman login bermerek Anda, terpisah penuh dari jaringan staf dan kasir.',
      tags: ['Custom Login Page', 'VLAN Tamu & Staf', 'Mikhmon/Radius'],
    },
    {
      id: 'cctv',
      icon: 'cctv',
      title: 'Instalasi CCTV IP & Analog + UPS',
      description: 'Gambar jelas siang dan malam, bisa dilihat dari HP, dan tetap merekam saat listrik padam.',
      tags: ['4MP/8MP Night Vision', 'Mobile View HP', 'Backup Listrik'],
    },
    {
      id: 'cabling',
      icon: 'cable',
      title: 'Structured Cabling & Rack Server',
      description: 'Kabel berlabel, rack tertata, dan jalur terdokumentasi. Perbaikan berikutnya tidak perlu menebak.',
      tags: ['UTP Cat6 / Fiber Optic', 'Patch Panel Rapi', 'UniFi/Ruijie AP'],
    },
  ],
}

/**
 * TARIF KALKULATOR (rupiah). `price: [min, max]`, `days: [min, max]` (hari kerja).
 * Harga sudah diturunkan dari PRD agar lebih terjangkau. Durasi dasar web juga dari PRD; tambahan durasi lain
 * adalah asumsi awal. GANTI sesuai kapasitas tim.
 */
export const CALCULATOR_CONFIG = {
  web: {
    types: {
      compro: { label: 'Company Profile / Landing Page', price: [1_500_000, 2_500_000], days: [5, 7] },
      ecommerce: { label: 'Toko Online / Katalog Transaksi', price: [3_500_000, 5_000_000], days: [10, 14] },
      webapp: { label: 'Sistem Informasi / POS / ERP Kustom', price: [6_000_000, 9_500_000], days: [21, 30] },
    },
    // Halaman sampai `included` sudah masuk harga dasar.
    pages: { min: 3, max: 25, included: 5, price: [150_000, 250_000], days: [0.5, 0.75] },
    features: {
      payment: { label: 'Payment Gateway Otomatis', price: [900_000, 1_200_000], days: [2, 3] },
      seo: { label: 'Optimasi SEO & Google Search Console', price: [400_000, 600_000], days: [0, 0] },
      auth: { label: 'Login Multi-Role & Dashboard Admin', price: [800_000, 1_200_000], days: [2, 4] },
    },
    // Biaya +15% dari total; durasi dikali 0,75.
    urgency: { label: 'Jalur Prioritas / Express Delivery', surcharge: 0.15, durationFactor: 0.75 },
    defaults: {
      webType: 'compro',
      pages: 5,
      features: { payment: false, seo: true, auth: false },
      urgency: false,
    },
  },
  infra: {
    cctv: {
      min: 0,
      max: 32,
      laborOnly: { label: 'Jasa instalasi & setting saja', pricePerPoint: [200_000, 300_000] },
      // Perekam dan hard disk makin besar mengikuti jumlah kamera. Perkiraan pasar Desember 2026, sesuaikan dengan harga beli.
      resolutions: {
        '2mp': {
          label: '2MP Full HD 1080p',
          recorder: 'NVR/DVR + HDD',
          recorderTiers: [
            { upTo: 4, price: [1_600_000, 2_000_000] },
            { upTo: 8, price: [3_000_000, 3_800_000] },
            { upTo: 16, price: [4_800_000, 6_200_000] },
            { upTo: 32, price: [8_000_000, 11_000_000] },
          ],
          pricePerPoint: [650_000, 800_000],
        },
        '4mp': {
          label: '4MP Quad HD 2K IP Cam PoE',
          recorder: 'NVR + HDD',
          recorderTiers: [
            { upTo: 4, price: [2_400_000, 3_000_000] },
            { upTo: 8, price: [3_900_000, 4_900_000] },
            { upTo: 16, price: [6_500_000, 8_500_000] },
            { upTo: 32, price: [11_000_000, 15_000_000] },
          ],
          pricePerPoint: [950_000, 1_150_000],
        },
      },
      daysPerPoint: [0.2, 0.3],
    },
    mikrotik: {
      none: { label: 'Tanpa MikroTik', hint: 'Jaringan yang ada sudah cukup', price: [0, 0], days: [0, 0] },
      basic: { label: 'Office / Kafe', hint: 'Bandwidth Management & VLAN/Hotspot', price: [1_000_000, 1_600_000], days: [1, 1] },
      enterprise: { label: 'Enterprise', hint: 'Multi-ISP Load Balance, Failover Otomatis & VPN', price: [2_250_000, 3_500_000], days: [1, 2] },
    },
    // GANTI: isi price dan days, misalnya price: [2_000_000, 3_500_000], days: [1, 2].
    // Selama masih null, Cisco masuk ke brief dengan keterangan "dihitung di penawaran".
    cisco: { label: 'Konfigurasi Switch / Router Cisco', hint: 'VLAN antar-divisi, inter-VLAN routing, ACL', price: null, days: null },
    cable: { min: 0, max: 300, step: 10, pricePerMeter: [12_000, 18_000], daysPerMeter: [0.005, 0.01] },
    ups: { label: 'Backup UPS untuk NVR & Router', price: [800_000, 1_100_000] },
    defaults: {
      cctvPoints: 4,
      cctvResolution: '2mp',
      includeHardware: true,
      mikrotikTier: 'none',
      addCisco: false,
      cableMeters: 50,
      addUps: false,
    },
  },
}

/**
 * PROMO PAKET. Selama promo berjalan, paket yang punya `promoPrice` memakai harga itu dan
 * `price` tampil dicoret sebagai harga normal. Setelah `endsAt` lewat, harga normal berlaku otomatis.
 * Pastikan `price` memang harga yang Anda kenakan di luar masa promo.
 */
export const PROMO = {
  enabled: true, // false untuk mematikan promo kapan saja
  name: 'Promo peluncuran',
  endsAt: '2027-01-31', // GANTI: hari terakhir promo, format TTTT-BB-HH
}

// GANTI isi `features` sesuai cakupan paket yang benar-benar Anda tawarkan.
export const PACKAGES = {
  web: [
    {
      id: 'web-starter',
      name: 'Web Starter UMKM',
      price: 2_500_000,
      promoPrice: 1_500_000,
      audience: 'Untuk usaha yang butuh tampil profesional secepatnya.',
      features: ['Hingga 5 halaman', 'Tampilan rapi di HP dan desktop', 'Tombol WhatsApp langsung', 'SEO dasar & Google Search Console', 'Serah terima source code & domain'],
    },
    {
      id: 'web-growth',
      name: 'Business Growth & E-Commerce',
      price: 6_500_000,
      promoPrice: 3_900_000,
      popular: true,
      audience: 'Untuk toko yang ingin pesanan masuk tanpa rekap manual.',
      features: ['Katalog, keranjang, dan checkout', 'Pembayaran QRIS / Virtual Account', 'Manajemen stok & cek ongkir', 'Dashboard admin penjualan', 'Pelatihan admin & panduan tertulis'],
    },
    {
      id: 'web-custom',
      name: 'Custom Web App / ERP',
      price: 12_000_000,
      promoPrice: 7_500_000,
      startingFrom: true,
      audience: 'Untuk proses operasional yang tidak cocok dengan aplikasi jadi.',
      features: ['Analisis alur kerja bersama tim Anda', 'Modul sesuai kebutuhan (POS, HRIS, stok)', 'Hak akses per peran', 'Integrasi REST API', 'Kepemilikan kode penuh & dokumentasi'],
    },
  ],
  infra: [
    {
      id: 'infra-wifi',
      name: 'Paket Wi-Fi Kafe / Kantor Anti-Lag',
      price: 2_200_000,
      promoPrice: 1_200_000,
      audience: 'Untuk Wi-Fi yang ramai pengguna dan sering lambat.',
      features: ['Jasa konfigurasi MikroTik (unit router terpisah)', 'Pembagian bandwidth per pengguna', 'Jaringan tamu terpisah dari kasir (VLAN)', 'Hotspot voucher atau halaman login', 'Diagram topologi & akses admin'],
    },
    {
      id: 'infra-cctv',
      name: 'Paket CCTV 4 Titik HD + Mobile View',
      price: 4_900_000,
      promoPrice: 4_400_000,
      popular: true,
      audience: 'Untuk toko, kafe, kantor kecil, dan rumah.',
      features: ['4 kamera Full HD dengan night vision', 'Perekam + hard disk', 'Instalasi dengan kabel hingga 60 meter', 'Pantau langsung dari HP', 'Garansi perangkat 1 tahun'],
    },
    {
      id: 'infra-business',
      name: 'Paket Infrastruktur Bisnis',
      price: 12_900_000,
      promoPrice: 11_500_000,
      audience: '8 CCTV + MikroTik + Rack, untuk gudang, klinik, dan sekolah.',
      features: ['8 kamera Full HD + perekam + hard disk', 'Unit MikroTik dengan VLAN & manajemen bandwidth', 'Rack dan kabel berlabel hingga 120 meter', 'Pantau langsung dari HP', 'Dokumentasi topologi lengkap'],
    },
  ],
}
