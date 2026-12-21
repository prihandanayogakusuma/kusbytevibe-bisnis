/**
 * SOLUSI PER KEBUTUHAN. Isinya masalah umum dan cara penanganannya, bukan klaim proyek.
 *
 * Punya proyek asli? Tambahkan entri baru dan pakai `impact` (hasil nyata) sebagai
 * pengganti `benefit`. Kartunya otomatis berjudul "Hasil".
 *
 * category  : fokus utama untuk filter, 'web' | 'mikrotik' | 'cctv' (boleh lebih dari satu)
 * solutions : daftar [jenis, teks]. Jenis menentukan ikonnya: 'web' | 'mikrotik' | 'cctv' | 'power'
 * photo     : opsional, nama foto di src/data/photos.js
 */
export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'Semua Solusi' },
  { id: 'web', label: 'Web & App' },
  { id: 'mikrotik', label: 'MikroTik, Cisco & Jaringan' },
  { id: 'cctv', label: 'CCTV' },
]

export const PORTFOLIO = [
  {
    id: 'gudang',
    photo: 'gudang',
    category: ['cctv', 'mikrotik'],
    title: 'Gudang dan pabrik',
    problem: 'Wi-Fi putus saat jam sibuk, banyak area tidak terpantau, dan stok masih dicatat manual.',
    solutions: [
      ['mikrotik', 'Load balance dan failover 2 ISP lewat MikroTik'],
      ['mikrotik', 'Access point per area dengan kabel Cat6 atau fiber optic'],
      ['cctv', 'IP Cam PoE di pintu bongkar muat, lorong rak, dan titik rawan'],
      ['power', 'UPS untuk NVR, router, dan switch'],
      ['web', 'Aplikasi stok untuk mencatat barang masuk dan keluar'],
    ],
    benefit: 'Koneksi punya jalur cadangan, dan seluruh area bisa dipantau dari HP.',
    tags: ['MikroTik', 'IP Cam PoE 4MP', 'NVR', 'UPS'],
  },
  {
    id: 'toko-online',
    photo: 'toko-online',
    category: ['web'],
    title: 'Toko yang masih terima pesanan lewat chat',
    problem: 'Pesanan dicatat manual, sehingga stok sering selisih dan balasan terlambat.',
    solutions: [
      ['web', 'Katalog, keranjang, dan checkout yang nyaman di HP'],
      ['web', 'Pembayaran QRIS dan Virtual Account dengan konfirmasi otomatis'],
      ['web', 'Stok berkurang sendiri setiap ada pesanan'],
      ['web', 'Cek ongkir langsung saat checkout'],
      ['web', 'Dashboard pesanan dan laporan penjualan'],
    ],
    benefit: 'Pesanan, pembayaran, dan stok tercatat otomatis di satu dashboard.',
    tags: ['React', 'Payment Gateway', 'API Ongkir'],
  },
  {
    id: 'kafe',
    photo: 'kafe',
    category: ['mikrotik', 'cctv'],
    title: 'Kafe dan coworking space',
    problem: 'Kasir ikut lambat setiap kali pengunjung ramai memakai Wi-Fi.',
    solutions: [
      ['mikrotik', 'VLAN terpisah untuk tamu, kasir, dan staf'],
      ['mikrotik', 'Batas bandwidth per pengguna, dengan prioritas untuk kasir'],
      ['mikrotik', 'Voucher hotspot dan halaman login bermerek Anda'],
      ['mikrotik', 'ISP cadangan yang aktif otomatis saat ISP utama putus'],
      ['cctv', 'Kamera di area kasir, pintu masuk, dan parkir'],
    ],
    benefit: 'Kasir punya jalurnya sendiri, seramai apa pun Wi-Fi tamu.',
    tags: ['MikroTik', 'VLAN', 'Mikhmon', 'Access Point UniFi'],
  },
  {
    id: 'klinik',
    photo: 'klinik',
    category: ['web', 'mikrotik'],
    title: 'Klinik dan praktik dokter',
    problem: 'Pasien menunggu tanpa kepastian dan berkas kunjungan sulit dicari.',
    solutions: [
      ['web', 'Pendaftaran dan antrean online, lengkap dengan jadwal dokter'],
      ['web', 'Riwayat kunjungan dengan hak akses untuk dokter, perawat, dan admin'],
      ['web', 'Backup data otomatis dan koneksi terenkripsi SSL'],
      ['mikrotik', 'Jaringan data pasien terpisah dari Wi-Fi pengunjung'],
      ['cctv', 'Kamera di ruang tunggu, apotek, dan pintu masuk'],
    ],
    benefit: 'Pasien tahu gilirannya, dan staf menemukan riwayat lewat pencarian.',
    tags: ['Web App', 'Role Access', 'Auto Backup', 'VLAN'],
  },
  {
    id: 'retail',
    photo: 'retail',
    category: ['cctv', 'web'],
    title: 'Minimarket dan toko multi-cabang',
    problem: 'Selisih kasir sulit ditelusuri dan rekaman hilang setiap listrik padam.',
    solutions: [
      ['cctv', 'Kamera di meja kasir, lorong rak, dan gudang belakang'],
      ['cctv', 'Semua cabang dipantau dari satu aplikasi di HP'],
      ['power', 'UPS untuk perekam dan router'],
      ['web', 'Kasir (POS) dan stok semua cabang di satu dashboard'],
      ['mikrotik', 'VPN MikroTik yang menghubungkan cabang dengan pusat'],
    ],
    benefit: 'Transaksi dan rekaman tiap cabang bisa dicek dari satu tempat.',
    tags: ['CCTV 2MP', 'NVR', 'UPS', 'POS', 'VPN'],
  },
  {
    id: 'sekolah',
    photo: 'sekolah',
    category: ['mikrotik', 'web'],
    title: 'Sekolah dan kampus',
    problem: 'Koneksi antargedung tidak stabil dan mengganggu ujian online.',
    solutions: [
      ['mikrotik', 'Backbone fiber optic antargedung'],
      ['mikrotik', 'Switch Cisco dengan VLAN untuk siswa, guru, dan tata usaha'],
      ['mikrotik', 'Failover 2 ISP dan akun hotspot per siswa'],
      ['web', 'Portal ujian dan materi di server lokal'],
      ['cctv', 'Kamera di gerbang, koridor, dan lab komputer'],
    ],
    benefit: 'Portal lokal tetap bisa dibuka walau internet sedang putus.',
    tags: ['Fiber Optic', 'Switch Cisco', 'Failover', 'Portal Web'],
  },
  {
    id: 'kantor',
    photo: 'kantor',
    category: ['mikrotik', 'web'],
    title: 'Kantor dan perusahaan jasa',
    problem: 'Semua divisi berbagi satu jaringan, kabel semrawut, dan absensi masih direkap manual.',
    solutions: [
      ['mikrotik', 'Switch Cisco dengan VLAN dan aturan akses per divisi'],
      ['mikrotik', 'VPN supaya karyawan bisa bekerja dari luar kantor'],
      ['mikrotik', 'Rack, patch panel, dan kabel berlabel beserta diagramnya'],
      ['web', 'Aplikasi absensi, cuti, dan persetujuan dokumen'],
      ['cctv', 'Kamera di pintu masuk, resepsionis, dan ruang server'],
    ],
    benefit: 'Akses tiap divisi teratur, dan gangguan lebih cepat dilacak karena jalurnya terdokumentasi.',
    tags: ['Switch Cisco', 'VPN', 'Rack & Cat6', 'HRIS'],
  },
  {
    id: 'penginapan',
    photo: 'penginapan',
    category: ['mikrotik', 'cctv'],
    title: 'Hotel, kos, dan restoran',
    problem: 'Tamu mengeluh Wi-Fi lemah di kamar, dan area umum sulit diawasi.',
    solutions: [
      ['mikrotik', 'Access point per lantai supaya sinyal merata'],
      ['mikrotik', 'Voucher Wi-Fi per kamar atau per meja, dengan masa berlaku'],
      ['mikrotik', 'Jaringan tamu terpisah dari kasir dan kantor'],
      ['cctv', 'Kamera di lobi, koridor, dan parkir, bukan di area pribadi'],
      ['web', 'Website dengan foto, harga, dan pemesanan lewat WhatsApp'],
    ],
    benefit: 'Wi-Fi tamu bisa diatur per kamar, dan area umum terpantau dari HP.',
    tags: ['Access Point', 'Hotspot Voucher', 'CCTV', 'Website'],
  },
  {
    id: 'umkm',
    photo: 'umkm',
    category: ['web'],
    title: 'Usaha yang belum punya website',
    problem: 'Calon pelanggan sulit menemukan info usaha, dan pertanyaan yang sama terus berulang di chat.',
    solutions: [
      ['web', 'Website company profile atau landing page yang cepat di HP'],
      ['web', 'Daftar layanan, harga, dan pertanyaan umum yang mudah dibaca'],
      ['web', 'SEO dasar, Search Console, dan profil usaha di Google Maps'],
      ['web', 'Tombol WhatsApp dengan pesan yang sudah terisi'],
      ['web', 'Domain, hosting, email bisnis, dan SSL disiapkan'],
    ],
    benefit: 'Pelanggan menemukan info lengkap sendiri, lalu menghubungi Anda saat sudah siap.',
    tags: ['Company Profile', 'SEO', 'Domain & Hosting'],
  },
]
