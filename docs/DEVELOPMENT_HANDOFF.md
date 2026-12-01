# Handoff pengembangan

## Status

Phase 5 melanjutkan checkout Ubuntu c1380a4. Preview produksi tersedia melalui perintah di README. Homepage meliputi identitas pribadi, Selected Work, Competition Journal, Achievements, Engineering Journey, About, keahlian teknis, dan kontak. Tersedia lima studi kasus dan tiga demo pendidikan. Hasil tim dengan sumber publik dan kontribusi pribadi tercatat terpisah dalam register media.

## Arsitektur

- src/main.tsx menyusun halaman indeks, navigasi serta pemilihan halaman melalui pathname. Tautan asli browser mendukung deep link dan riwayat navigasi.
- src/RobotPlate.tsx memilih enhancement atau fallback foto. src/scene.ts memuat Three.js secara dinamis, memproyeksikan satu bidang foto lineup dan jangkar nomor 1 dengan PerspectiveCamera. Titik sumber berada pada (0,79; 0,45) dari kiri atas. Resize, scroll, preferensi gerak dan perubahan framing menjadwalkan render sesuai kebutuhan.
- src/work.ts menyimpan register konten; src/CaseStudy.tsx merender detail dan video. src/Filmstrip.tsx menghubungkan still ke waktu rekaman.
- src/Demos.tsx memuat tiga diagram SVG dengan slider atau tombol native. Nilai dan distribusi sintetis untuk pengajaran.
- src/style.css dan src/portfolio.css mengatur tipografi, palet, komposisi, motion dan breakpoint.
- public/media berisi seluruh turunan yang diperlukan. Lihat media-evidence.md untuk asal dan hak pakai. Recovery, sertifikat dan dokumen profil internal tidak diperlukan saat instalasi.
- AGENTS.md dan .agents/skills memuat anti-ai-slop, editorial-art-direction, advanced-typography, creative-frontend, motion-design, robotics-visualization, engineering-storytelling dan visual-quality-audit.

## Instalasi dan browser test

Salin atau clone checkpoint beserta package-lock.json. Gunakan perintah di README untuk npm ci, build dan preview. Preview harus melayani build terbaru pada loopback port 4173. Untuk URL lain, set PREVIEW_URL sebelum QA.

**PowerShell**, dengan Microsoft Edge sudah terpasang:

```powershell
New-Item -ItemType Directory -Force .local/tmp | Out-Null
$env:TEMP = (Resolve-Path .local/tmp).Path
$env:TMP = $env:TEMP
npm.cmd run qa
```

**Ubuntu**, dari root project:

```sh
export PLAYWRIGHT_BROWSERS_PATH="$PWD/.local/pw-browsers"
npx playwright install chromium
npm run qa
```

Playwright menggunakan msedge pada Windows dan chromium pada Linux. BROWSER_CHANNEL dapat disetel ke chrome atau msedge untuk browser yang terpasang. Ubuntu memerlukan pustaka sistem Chromium dan dukungan codec video H.264. Jika Playwright melaporkan dependensi OS hilang, ikuti daftar dependensi untuk distribusi laptop melalui administrator kantor. File screenshot serta results.json ditulis ulang oleh QA di review/.

## Terbuka untuk review

- Suite regresi Phase 5 dijalankan pada Ubuntu dengan Chromium headless dan SwiftShader. Cakupan pengujian perangkat dicatat di review/QA.md.
- Tinjau framing potret, crop kepala robot, ukuran judul, dan urutan cerita sebelum publikasi. Cek hak foto kompetisi dan footage.
- Tambahkan bukti motion, trajectory lokalisasi, serta dataset pengukuran depth ketika tersedia. Saat ini halaman motion berdasarkan keterangan pemilik.
- Untuk hosting statis di masa depan, permintaan /work/* perlu dikembalikan ke index.html. Situs saat ini hanya disajikan lokal.

## Review Phase 5

Perbandingan sebelum dan sesudah berada di review/phase5/comparison-1440.png dan comparison-390.png. Screenshot penuh ada di review/home-1440.png, home-1920.png dan mobile-390.png. Rekaman review/phase5/hero-and-motion.webm mencakup opening, pointer, anotasi, reset, framing, preview proyek dan perjalanan. Bukti Phase 4 dapat dilihat pada checkpoint c1380a4.

CSS pada akhir src/portfolio.css mengatur urutan judul, bukaan foto, tahun perjalanan, jurnal dan closing. Kamera berbagi waktu mulai dengan reveal foto. Jika texture baru siap setelah reveal selesai, kamera langsung mengikuti posisi saat itu. Framing penuh mengurangi orbit agar seluruh foto tetap terlihat. Gunakan koordinat sumber foto untuk menyunting jangkar dan perbarui juga posisi fallback CSS jika titik sumber berubah.

Untuk merekam ulang dengan preview produksi aktif, jalankan `node scripts/record-hero.mjs`. Kedua skrip browser menerima PREVIEW_URL, BROWSER_CHANNEL dan CHROMIUM_PATH (path executable opsional). Untuk perekaman, Playwright memerlukan FFmpeg. Instal dengan `npx playwright install ffmpeg` pada lokasi browser yang sama.

Hero memakai lineup.webp dalam resolusi sumber 1280 × 853. Foto nomor 4 tetap tersedia sebagai arsip pendukung. Hubungan nomor 1 dengan pekerjaan Akbar berasal dari konfirmasi pemilik. Foto pendekatan frontal nomor 4 tidak digunakan untuk atribusi ini. Pemilik mengonfirmasi tautan Instagram akbar_iqvi pada Phase 5.

Backup source lokal dapat dibuat kembali dengan `git archive --format=zip --output=phase5-source.zip HEAD`. Arsip berisi berkas terlacak, termasuk turunan foto yang dibutuhkan dan bukti QA. Instal dependensi dari lockfile setelah ekstraksi.
