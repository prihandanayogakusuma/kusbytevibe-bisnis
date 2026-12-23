/**
 * HALAMAN LAYANAN. Satu halaman untuk satu kata kunci yang dicari orang di Google.
 * Angka harga dan durasi diambil dari CALCULATOR_CONFIG, jadi ikut berubah bila tarif diubah.
 * `services`, `packages`, `works`, dan `sharedFaq` merujuk ke `id` di catalog.js, works.js, dan faq.js.
 */
import { CALCULATOR_CONFIG, COMPANY_INFO } from './catalog.js'
import { formatRange, formatRupiah } from '../lib/calculator.js'

const { web, infra } = CALCULATOR_CONFIG
const days = ([min, max]) => `${min}–${max} hari kerja`
const cities = COMPANY_INFO.cities.join(', ')

export const LANDING_PAGES = [
  {
    slug: 'jasa-pembuatan-website',
    category: 'web',
    name: 'Jasa Pembuatan Website',
    topic: 'jasa pembuatan website', // dipakai di tengah kalimat
    title: 'Jasa Pembuatan Website Terpercaya Jakarta & Jabodetabek | KusByteVibe',
    description:
      'Jasa pembuatan website company profile, landing page, dan toko online yang cepat di HP dan siap Google. Source code milik Anda, garansi tertulis. Jabodetabek dan seluruh Indonesia.',
    eyebrow: 'Jasa pembuatan website',
    h1: 'Jasa Pembuatan Website yang Cepat, Rapi, dan Mudah Ditemukan di Google',
    intro:
      'Website company profile, landing page, dan toko online untuk UMKM, kafe, klinik, sekolah, hingga perusahaan. Dikerjakan online untuk seluruh Indonesia, dan bisa bertemu langsung untuk klien di Jabodetabek.',
    photo: 'web',
    services: ['compro', 'ecommerce', 'cloud'],
    packages: ['web-starter', 'web-growth'],
    estimator: 'web',
    benefits: [
      { title: 'Cepat dibuka di HP', text: 'Sebagian besar pengunjung datang dari HP, jadi tampilan dan kecepatan di HP jadi prioritas.' },
      { title: 'Siap dicari di Google', text: 'Judul, deskripsi, data terstruktur, sitemap, dan Google Search Console dipasang sejak awal.' },
      { title: 'Pengunjung jadi pelanggan', text: 'Tombol WhatsApp, formulir, dan harga yang jelas mengarahkan pengunjung untuk menghubungi Anda.' },
      { title: 'Milik Anda sepenuhnya', text: 'Source code, domain, hosting, dan akun admin diserahkan setelah pelunasan.' },
    ],
    works: ['limbah-elektronik', 'website'],
    faq: [
      {
        id: 'biaya-website',
        question: 'Berapa biaya jasa pembuatan website?',
        answer: `Website company profile atau landing page berkisar ${formatRange(...web.types.compro.price)}, dan toko online ${formatRange(...web.types.ecommerce.price)}, belum termasuk domain, hosting, dan pajak. Hitung kisaran yang lebih tepat lewat kalkulator di halaman utama, atau lihat harga paket di halaman ini.`,
      },
      {
        id: 'lama-website',
        question: 'Berapa lama proses pembuatan website?',
        answer: `Company profile atau landing page sekitar ${days(web.types.compro.days)}, toko online sekitar ${days(web.types.ecommerce.days)}. Butuh lebih cepat? Ada jalur prioritas dengan tambahan biaya ${web.urgency.surcharge * 100}%.`,
      },
      {
        id: 'website-google',
        question: 'Apakah website saya bisa muncul di Google?',
        answer:
          'Bisa. Kami memasang dasar-dasar SEO dan mendaftarkan website ke Google Search Console, sehingga Google bisa membaca dan mengindeksnya. Posisi di hasil pencarian bergantung pada persaingan kata kunci dan biasanya naik bertahap dalam beberapa minggu sampai bulan.',
      },
    ],
    sharedFaq: ['hak-akses', 'terpercaya', 'termin'],
  },
  {
    slug: 'jasa-pembuatan-aplikasi',
    category: 'web',
    name: 'Jasa Pembuatan Aplikasi',
    topic: 'jasa pembuatan aplikasi',
    title: 'Jasa Pembuatan Aplikasi Kasir, Inventaris & Web App Kustom | KusByteVibe',
    description:
      'Jasa pembuatan aplikasi web kustom: kasir (POS), stok, HRIS, helpdesk, dan dashboard yang mengikuti alur kerja bisnis Anda. Coba demo kasirnya, source code milik Anda.',
    eyebrow: 'Jasa pembuatan aplikasi',
    h1: 'Jasa Pembuatan Aplikasi yang Mengikuti Cara Kerja Bisnis Anda',
    intro:
      'Kasir, stok, HR, helpdesk, atau dashboard laporan yang dibuat khusus untuk alur kerja tim Anda, bukan sebaliknya. Bisa dipakai dari komputer dan HP, dengan hak akses per peran.',
    photo: 'web',
    services: ['webapp', 'cloud'],
    packages: ['web-custom'],
    estimator: 'web',
    demo: true,
    benefits: [
      { title: 'Dibuat dari alur kerja Anda', text: 'Kami mulai dengan memetakan proses yang berjalan sekarang, lalu aplikasinya menyesuaikan.' },
      { title: 'Hak akses per peran', text: 'Kasir, admin gudang, dan pemilik usaha masing-masing hanya melihat yang perlu mereka lihat.' },
      { title: 'Bisa disambung ke sistem lain', text: 'Integrasi lewat REST API dengan pembayaran, akuntansi, atau aplikasi yang sudah Anda pakai.' },
      { title: 'Kode dan dokumentasi milik Anda', text: 'Aplikasi bisa dikembangkan lagi oleh tim mana pun tanpa terkunci pada kami.' },
    ],
    works: ['warung-sembako', 'helpdesk', 'psikotes', 'rencana-menikah'],
    faq: [
      {
        id: 'biaya-aplikasi',
        question: 'Berapa biaya jasa pembuatan aplikasi?',
        answer: `Sistem informasi, kasir (POS), atau ERP kustom umumnya berkisar ${formatRange(...web.types.webapp.price)} untuk ${web.pages.included} modul, ditambah ${formatRange(...web.pages.price)} per modul berikutnya. Biaya pasti tercantum di penawaran setelah alur kerjanya kami pelajari.`,
      },
      {
        id: 'lama-aplikasi',
        question: 'Berapa lama proses pembuatan aplikasi?',
        answer: `Untuk ${web.pages.included} modul pertama sekitar ${days(web.types.webapp.days)}. Modul tambahan, login multi-peran, dan integrasi pembayaran menambah waktu; rinciannya ada di timeline penawaran.`,
      },
      {
        id: 'jenis-aplikasi',
        question: 'Aplikasi apa saja yang bisa dibuat?',
        answer:
          'Contohnya aplikasi kasir dan stok, inventaris gudang, HRIS dan absensi, helpdesk IT, psikotes online, hingga dashboard laporan. Beberapa di antaranya bisa dilihat di bagian hasil karya di halaman ini.',
      },
    ],
    sharedFaq: ['hak-akses', 'garansi', 'termin'],
  },
  {
    slug: 'jasa-pasang-cctv-mikrotik',
    category: 'infra',
    name: 'Jasa Pasang CCTV & MikroTik',
    topic: 'jasa pasang CCTV & MikroTik',
    title: 'Jasa Pasang CCTV, MikroTik & Wi-Fi Kantor Jabodetabek | KusByteVibe',
    description: `Jasa pasang CCTV yang bisa dipantau dari HP, setting MikroTik dan Cisco, Wi-Fi kafe dan kantor, serta kabel rapi. Survei gratis di ${cities}.`,
    eyebrow: 'Jasa pasang CCTV & jaringan',
    h1: 'Jasa Pasang CCTV, MikroTik, dan Wi-Fi Kantor di Jabodetabek',
    intro: `CCTV yang bisa dipantau dari HP, internet kantor dengan jalur cadangan, dan Wi-Fi tamu yang terpisah dari kasir. Survei lokasi gratis di ${cities}.`,
    photo: 'infra',
    services: ['cctv', 'mikrotik', 'cisco', 'hotspot', 'cabling'],
    packages: ['infra-wifi', 'infra-cctv', 'infra-business'],
    estimator: 'infra',
    benefits: [
      { title: 'Survei lokasi gratis', text: `Kami datang mengukur titik kamera dan jalur kabel di ${COMPANY_INFO.siteArea} sebelum memberi penawaran.` },
      { title: 'Tetap jalan saat gangguan', text: 'Dua ISP dengan failover otomatis, dan UPS agar CCTV dan router tetap menyala saat listrik padam.' },
      { title: 'Rapi dan terdokumentasi', text: 'Kabel berlabel, rack tertata, dan diagram topologi diserahkan bersama akun admin.' },
      { title: 'Garansi resmi', text: 'Perangkat bergaransi resmi 1 tahun, dengan dukungan teknis setelah pemasangan.' },
    ],
    infraWork: true,
    faq: [
      {
        id: 'biaya-cctv',
        question: 'Berapa biaya jasa pasang CCTV?',
        answer: `Kalau perangkat sudah Anda siapkan, jasa instalasi dan setting berkisar ${formatRange(...infra.cctv.laborOnly.pricePerPoint)} per titik kamera. Kalau sekalian dengan perangkat, lihat paket CCTV di halaman ini atau hitung jumlah titik Anda di kalkulator halaman utama. Kabel dihitung ${formatRupiah(infra.cable.pricePerMeter[0])}–${formatRupiah(infra.cable.pricePerMeter[1])} per meter.`,
      },
      {
        id: 'biaya-mikrotik',
        question: 'Berapa biaya setting MikroTik untuk kantor atau kafe?',
        answer: `Setting MikroTik untuk kantor atau kafe (manajemen bandwidth, VLAN, hotspot) berkisar ${formatRange(...infra.mikrotik.basic.price)}. Untuk multi-ISP dengan load balance, failover otomatis, dan VPN berkisar ${formatRange(...infra.mikrotik.enterprise.price)}. Unit router dirinci terpisah di BoQ.`,
      },
      {
        id: 'wilayah-cctv',
        question: 'Wilayah mana saja yang dilayani untuk pemasangan?',
        answer: `Pemasangan CCTV dan jaringan kami layani di ${cities}. Survei lokasinya gratis.`,
      },
    ],
    sharedFaq: ['listrik-padam', 'hak-akses', 'garansi'],
  },
]

export const findLandingPage = (slug) => LANDING_PAGES.find((page) => page.slug === slug)
