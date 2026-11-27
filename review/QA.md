# QA Phase 4 · Match Notebook

Review lokal pada 27 November 2026, Ubuntu 24.04.5 LTS, Node 22.23.5, Playwright 1.56.1 dan Chromium headless 159.0.8154.6. Preview produksi dilayani di loopback. Baseline Git sebelum pekerjaan adalah f647116. Laporan Phase 3 tersedia di checkpoint tersebut.

## Audit visual

Pada baseline 1440 px, foto detail nomor 4 dan judul berada dalam dua kolom dengan bobot yang hampir setara. Komposisi baru memberi lineup bidang landscape sesuai rasio kamera. Bola, kedua robot tepi dan pelat kuning masuk ke dalam bingkai. Pengantar pribadi dan potret mendampingi headline. Pada inspeksi pertama di 390 px, tombol tepat di koordinat dada menutup nomor. Pada hasil akhir, garis pendek menghubungkan tombol di atas dada dengan koordinat sumber.

Perbandingan desktop dan mobile tersedia di phase4/comparison-1440.png dan phase4/comparison-390.png, dengan baseline di kiri. home-1440.png dan mobile-390.png berisi halaman penuh. phase4/hero-interaction.webm adalah rekaman interaksi Chromium. interaction.webm di direktori induk merupakan arsip Phase 3.

Preview Selected Work menggunakan tangkapan lokalisasi, visualisasi bidang dan foto tim Singapura. Entri motion menampilkan rutinitas dalam tipografi. Jurnal mendampingi foto tim dengan kontribusi individu. Dua peringkat tim memiliki komposisi tersendiri, diikuti catatan PBL Expo. About menempatkan foto asli dan nama lengkap berdampingan.

## Validasi

Suite produksi selesai dengan 24 kelompok pemeriksaan lulus dan nol error runtime atau permintaan aset gagal yang tercatat.

| Pemeriksaan | Metode |
| --- | --- |
| Build | npm run build menjalankan tsc --noEmit dan build Vite produksi. Build final 38 modul, 5,71 detik. |
| Layout | Homepage 360, 390, 430, 768, 1280, 1366, 1440 dan 1920 px. Lima deep link juga diperiksa pada 360 px. |
| Kamera dan hotspot | Skrip mengukur koordinat jangkar dalam viewport foto, perubahan setelah pointer bergerak dan posisi setelah kembali netral. Focus membuka catatan, Tab mencapai studi kasus, Escape menutup catatan. Tap membuka dan menutup anotasi. |
| Navigasi dan motion | Scroll native, Full view, skip link, field note, hover dan fokus pada empat preview, Enter ke studi kasus dan browser Back. Transisi halaman memakai fitur CSS browser, dengan navigasi dokumen asli. |
| Fallback | Perubahan reduced motion saat runtime, context loss, WebGL dinonaktifkan sebelum startup, dan touch emulasi. Foto dan kontrol tetap tersedia. |
| Demo | Slider dan sentuhan keeper, kondisi retreat, pemilihan dan pemutaran video mulai detik 9, urutan resampling lokalisasi, angle 55° dan raw returns pada demo bidang. |
| Runtime | Monitor pageerror, console error, HTTP ≥400 dan kegagalan permintaan aset selama suite lokal. Rincian assertion dan hasil ada di results.json. |

## Pengukuran dan cakupan

- Foto hero 132.748 byte WebP, dari JPEG asli 158.413 byte, dengan resolusi tetap 1280 × 853. JS utama 67,15 kB gzip, chunk Three.js dinamis 119,39 kB gzip, CSS 5,43 kB gzip.
- Satu observasi loopback 1440 × 900 mencatat first contentful paint pada 820 ms. Setelah adegan stabil, tidak ada panggilan drawElements tambahan dalam interval 1.500 ms. Data Performance API dan identitas renderer ada di phase4/performance.json.
- Chromium memakai SwiftShader dan touch emulasi. GPU laptop fisik, sentuh perangkat nyata, screen reader, Safari, Firefox dan pengujian ulang Windows masih terbuka. Pengukuran lokal tidak mencakup FPS atau Lighthouse.
- Tautan GitHub baseline mengembalikan HTTP 200. LinkedIn mengembalikan HTTP 999 untuk pemeriksaan otomatis. Instagram dan tiga dokumen privat PROFILE_AND_EVIDENCE.md, ASSET_AUDIT.md dan ART_DIRECTION.md tidak tersedia di checkout. Atribusi mengikuti register media, checkpoint dan konfirmasi pemilik mengenai nomor 1.
