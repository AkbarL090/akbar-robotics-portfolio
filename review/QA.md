# QA Phase 5 · Match Notebook

1 Desember 2026. Checkout awal Ubuntu bersih pada c1380a4. Baseline direkam ulang dari build lokal sebelum perubahan. Preview final diuji pada loopback di Ubuntu dengan Node 22.23.5, Playwright 1.56.1 dan Chromium headless 159.0.8154.6.

## Review visual

- **Opening.** Pada screenshot awal mobile, pengantar memisahkan headline dari foto. Pada komposisi final, judul dua baris langsung membuka lineup dan diikuti potret, nama serta tugas Akbar pada keeper kuning. Screenshot desktop iterasi pertama memperlihatkan “TO” terpisah dari “MOTION”. Ukuran huruf dikoreksi agar frasa terbaca dalam satu baris.
- **Foto dan kamera.** Bukaan bingkai dan tiga potongan judul saling menyusul. Kamera naik dari framing rendah menuju lineup, kemudian merespons pointer dan scroll. Bola dan robot dipertahankan pada satu bidang fotografi. Penunjuk pelat nomor memakai proyeksi kamera yang sama. Kontrol tetap berupa elemen HTML.
- **Dokumentasi.** Selected Work memakai potongan foto dan timestamp rekaman. Entri gerak humanoid tetap menggunakan tipografi. Jurnal memberi frame utuh setelah reveal, angka peringkat berada bersama atribusi tim. Di Journey, dokumentasi bidang dan normal terhubung ke studi depth secara langsung. Tahun, kompetisi dan periode riset mengikuti bukti yang tersedia.
- **Identitas dan closing.** Potret dan byline memperkenalkan Akbar di awal. About menguraikan keputusan keeper dan riset pose. Nama pemilik di footer diganti dengan undangan kontak, disertai tiga tautan profil.
- **Bukti.** Lihat phase5/comparison-1440.png dan comparison-390.png, dengan baseline di kiri. home-1440.png, home-1920.png dan mobile-390.png memuat halaman penuh. Rekaman phase5/hero-and-motion.webm berdurasi 16,12 detik, 1280 × 800, VP8.

## Hasil pengujian

| Pemeriksaan | Hasil |
|---|---|
| TypeScript dan build | tsc --noEmit lulus, Vite menyelesaikan 38 modul dalam 4,27 detik. Percobaan build sebelumnya mengalami konflik dua proses yang menulis ke dist. Build serial final berhasil. |
| Regresi produksi | 26 kelompok pemeriksaan selesai dengan nol pageerror, console error atau kegagalan aset. Rincian terdapat di results.json. Percobaan awal pengujian opening mengenai preview build lama saat build masih berlangsung. Suite final dimulai setelah build selesai. |
| Layout | Homepage lolos overflow pada 360, 390, 430, 768, 1280, 1366, 1440 dan 1920 px. Kelima studi kasus juga diuji pada 360 px. |
| Motion dan navigasi | Browser mencatat event entrance foto dan judul. Pengujian memeriksa posisi jangkar, gerak pointer, reset, toggle framing, hover/fokus preview, navigasi kasus dan Back, serta perubahan transform penanda tahun setelah scroll. |
| Aksesibilitas | Skip link, keyboard untuk membuka anotasi dan mencapai link, Escape, field note, kontrol demo, perubahan reduced motion saat runtime, WebGL context loss, startup tanpa WebGL, tap dan framing pada emulasi sentuh. |
| Demo | Bola dan slider keeper, kondisi retreat, seek dan playback video; langkah lokalisasi sampai resampling; sudut 55° dan raw returns pada bidang. |
| Sosial | Tiga href sama dengan URL yang dikonfirmasi pemilik. Permintaan HTTP dari Ubuntu mendapatkan GitHub 200, Instagram 200 dan LinkedIn 999. Isi profil LinkedIn belum terverifikasi melalui permintaan otomatis. |

## Performa

Pengukuran before-performance.json dan after-performance.json di phase5/ memakai build produksi, browser, viewport 1440 × 900, SwiftShader dan metode yang sama. Setiap versi diukur sekali pada laptop kantor. Aktivitas aplikasi lain dan cache OS tidak dikendalikan.

| Observasi | Phase 4 | Phase 5 |
|---|---:|---:|
| First contentful paint lokal | 640 ms | 780 ms |
| Panggilan drawElements hingga selesai pengamatan | 1 | 20 |
| Panggilan drawElements tambahan dalam 1,5 detik idle | 0 | 0 |
| JavaScript utama, gzip | 67,15 kB | 67,30 kB |
| Chunk scene, gzip | 119,39 kB | 119,50 kB |
| CSS, gzip | 5,43 kB | 6,35 kB |

Sampel FCP final lebih lambat 140 ms. Satu sampel per versi belum cukup untuk mengatribusikan selisih ke perubahan kode. Render tambahan terjadi selama entrance. DPR dibatasi 1,5 dan tekstur lineup tetap 132.748 byte. RAF berhenti ketika kamera stabil dan saat hero keluar viewport.

## Batas validasi

Uji regresi memakai software WebGL. Chromium headless dengan backend GL native dan Vulkan Intel gagal menyediakan canvas untuk probe perangkat keras. Laptop melaporkan Intel UHD Graphics 620. Percobaan Firefox melalui GeckoDriver mengalami timeout saat startup, lalu koneksi Marionette terputus pada percobaan ulang sebelum identitas renderer dapat dibaca. Pengujian hero pada GPU fisik masih terbuka. Emulasi sentuh belum mencakup perangkat sentuh fisik. Windows, Safari, pembaca layar, FPS dan Lighthouse belum diuji pada fase ini. Foto tambahan di references/ hanya lineup. Ketiga dokumen privat yang disebut AGENTS.md tidak ditemukan di checkout maupun daftar isi ZIP handoff lokal. Register media dan konfirmasi pemilik menjadi dasar atribusi.
