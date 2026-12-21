/**
 * HASIL KARYA. Isi hanya dengan yang benar-benar dibuat.
 * Gambar ada di public/images/, rasio 16:9 dan lebar minimal 800 px. `link` opsional: { href, label }.
 */
export const WORKS = [
  {
    id: 'limbah-elektronik',
    label: 'Website company profile',
    title: 'Website pengelola limbah elektronik',
    description: 'Company profile berisi profil perusahaan, visi-misi, sejarah, jajaran manajemen, layanan, dan portofolio proyek.',
    image: { src: '/images/karya-limbah-elektronik.webp', alt: 'Halaman depan website perusahaan pengelola limbah elektronik' },
  },
  {
    id: 'psikotes',
    label: 'Web app',
    title: 'Aplikasi psikotes kerja',
    description: 'Platform online untuk perusahaan yang ingin menilai kecerdasan, kepribadian, dan kemampuan kerja calon karyawan.',
    image: { src: '/images/karya-psikotes.webp', alt: 'Halaman masuk aplikasi psikotes kerja' },
  },
  {
    id: 'helpdesk',
    label: 'Web app',
    title: 'Helpdesk IT',
    description: 'Aplikasi untuk mencatat, mengelola, memprioritaskan, dan menyelesaikan permintaan atau gangguan teknis.',
    image: { src: '/images/karya-helpdesk.webp', alt: 'Halaman masuk dan pendaftaran aplikasi Helpdesk IT' },
  },
  {
    id: 'warung-sembako',
    label: 'Aplikasi desktop',
    title: 'Kasir warung sembako',
    description: 'Aplikasi kasir di komputer untuk mengotomatiskan pekerjaan warung, dengan dashboard penjualan dan stok.',
    image: { src: '/images/karya-warung-sembako.webp', alt: 'Dashboard aplikasi kasir warung sembako' },
  },
  {
    id: 'rencana-menikah',
    label: 'Web app',
    title: 'Rencana Menikah',
    description: 'Aplikasi untuk mengatur seluruh rencana pernikahan sampai hari pelaminan, termasuk membuat dan mengirim undangan massal.',
    image: { src: '/images/karya-rencana-menikah.webp', alt: 'Halaman masuk aplikasi Rencana Menikah' },
  },
  {
    id: 'website',
    label: 'Website kami',
    title: 'Website KusByteVibe',
    description: 'Halaman yang sedang Anda buka ini, lengkap dengan kalkulator biaya dan simulasi gangguan jaringan.',
    image: { src: '/images/karya-website.webp', alt: 'Tampilan halaman depan website KusByteVibe' },
    link: { href: '#simulasi', label: 'Coba simulasinya' },
  },
]

/**
 * PENGALAMAN INFRASTRUKTUR. `scope` berlaku gabungan, tidak dirinci per perusahaan.
 * `name` tidak tampil di layar, tetapi dibacakan oleh pembaca layar dan dibaca Google.
 */
export const INFRA_WORK = {
  title: 'Jaringan, server, dan CCTV',
  description: 'Selain membuat aplikasi, kami juga berpengalaman mengerjakan infrastruktur IT di perusahaan dan rumah sakit.',
  scope: [
    { icon: 'router', label: 'Setting router MikroTik' },
    { icon: 'network', label: 'Setting switch Cisco' },
    { icon: 'server', label: 'Setting server' },
    { icon: 'cctv', label: 'Pemasangan CCTV' },
  ],
  companies: [], // isi dari menunggu-izin/BACA-DULU.md setelah izinnya ada; logonya otomatis berputar
}

/** Demo buatan sendiri dengan data contoh, ditampilkan terpisah dari proyek di atas. */
export const DEMO = {
  id: 'kasir',
  label: 'Demo interaktif',
  title: 'Coba sendiri aplikasi kasir kafe',
  description: 'Demo dengan data contoh. Buat pesanan, terima pembayaran, lalu buka laporannya.',
  points: [
    'Stok berkurang otomatis setiap transaksi',
    'Diskon, pajak, dan kembalian dihitung sendiri',
    'Laporan omzet, menu terlaris, dan stok menipis',
  ],
  image: { src: '/images/karya-kasir.webp', alt: 'Tampilan demo kasir: daftar menu di kiri dan pesanan di kanan' },
  link: { href: '/demo/kasir/', label: 'Coba demo kasir' },
}
