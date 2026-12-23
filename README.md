# KusByteVibe Solutions

Website company profile, kalkulator estimasi, dan lead WhatsApp. React + Vite + Tailwind CSS, tanpa backend.

```bash
npm install
npm run dev      # mode pengembangan
npm test         # uji kalkulator dan format pesan WhatsApp
npm run build    # hasil siap unggah ada di folder dist/
```

## Mengganti data contoh

Cari kata `GANTI` di `src/data/`:

- `catalog.js`: nomor WhatsApp, kontak, domain, area layanan, harga, tarif kalkulator, isi paket
- `portfolio.js`: solusi per kebutuhan. Proyek asli bisa ditambahkan dengan field `impact`
- `works.js`: hasil karya. Demo kasir ada di `src/demo/` dan dibuka di `/demo/kasir/`
- `photos.js`: daftar foto stok di `public/images/`. Ganti dengan foto tim sendiri bila sudah ada
- `faq.js`: kebijakan survei, garansi, dan termin
- `landing.js`: halaman layanan (`/jasa-pembuatan-website` dan lainnya). Tambah satu objek untuk halaman baru; sitemap dan footer ikut otomatis. Di mode dev buka `/landing.html?page=<slug>`

Meta tag dan JSON-LD di `index.html` mengambil domain dan kontak dari `catalog.js` saat build.
`npm run build` juga me-render halaman jadi HTML statis (`scripts/prerender.js`) supaya isinya langsung terbaca Google.
Kode yang memakai `window`, `document`, atau `localStorage` harus ditaruh di `useEffect` atau event handler, bukan saat render.
Jika tarif di `catalog.js` diubah, sesuaikan juga angka harapan di `src/lib/calculator.test.js`.
