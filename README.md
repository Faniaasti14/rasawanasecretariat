# Rasawana Secretariat — PWA

Portal sederhana untuk Paguyuban KSE UIN Jakarta · Kabinet Rasawana.

## Isi folder
- `index.html` — halaman depan / launcher.
- `manifest.webmanifest` — nama, warna, dan ikon aplikasi.
- `sw.js` — service worker untuk cache dasar.
- `icons/logo.png` — logo asli dengan latar transparan.
- `icons/apple-touch-icon.png` — ikon pintasan iPhone (180×180).
- `icons/icon-192.png` dan `icons/icon-512.png` — ikon Android/PWA.
- `icons/*-maskable.png` — versi ikon untuk area maskable Android.

Ikon aplikasi memakai latar navy-teal agar tidak muncul sebagai kotak hitam; file `icons/logo.png` tetap mempertahankan transparansi asli logo.

## Cara deploy dengan GitHub Pages (tanpa coding)

1. Ekstrak ZIP ini di komputer.
2. Masuk ke https://github.com/ lalu login.
3. Klik **New repository**.
4. Isi nama repository: `rasawana-secretariat`.
5. Pilih **Public**, lalu klik **Create repository**.
6. Di halaman repository, klik **Add file → Upload files**.
7. Buka folder hasil ekstrak, pilih SEMUA ISI di dalam folder (index.html, manifest.webmanifest, sw.js, README.md, dan folder icons), lalu tarik ke area upload GitHub.
   - Pastikan `index.html` berada langsung di halaman utama repository, bukan di dalam folder bertingkat tambahan.
8. Klik **Commit changes**.
9. Buka **Settings → Pages**.
10. Pada **Build and deployment**, pilih **Deploy from a branch**.
11. Pilih branch **main** dan folder **/(root)**, lalu klik **Save**.
12. Tunggu beberapa menit. GitHub akan menampilkan alamat situs, biasanya:
    `https://USERNAME.github.io/rasawana-secretariat/`

Ganti `USERNAME` dengan username GitHub kamu. Jangan menebak alamat sebelum GitHub Pages selesai menerbitkan situs.

## Memasang di iPhone
1. Buka alamat GitHub Pages melalui Safari (bukan browser dalam aplikasi).
2. Tekan tombol Share.
3. Pilih **Add to Home Screen / Tambah ke Layar Utama**.
4. Nama yang disarankan: **Rasawana Secretariat**.
5. Jika tersedia, aktifkan **Open as Web App** lalu tekan Add.

## Memasang di Android
1. Buka alamat GitHub Pages melalui Chrome.
2. Tekan menu titik tiga.
3. Pilih **Install app** atau **Add to Home screen**.
4. Ikuti konfirmasi Chrome.

## Tes sebelum dipasang
Buka alamat berikut setelah deploy:
- `https://USERNAME.github.io/rasawana-secretariat/`
- `https://USERNAME.github.io/rasawana-secretariat/manifest.webmanifest`
- `https://USERNAME.github.io/rasawana-secretariat/icons/apple-touch-icon.png`

Pastikan halaman dan ikon dapat dibuka tanpa error.

## Catatan
- Ini adalah launcher PWA; tombol utamanya membuka KSE Letter Generator di Google Sites.
- Sistem Apps Script, database, dan Google Sites yang sudah ada tidak diubah.
- Repository Public berarti kode dan aset logo di dalamnya dapat dilihat publik. Jangan masukkan database beswan, data pribadi, token, atau kredensial ke repository ini.
- Untuk memperbarui tampilan, unggah file revisi ke repository yang sama.
