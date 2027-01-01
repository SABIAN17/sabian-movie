# SABIAN MOVIE — paket publikasi

## Struktur
- `client/`: website React + Vite, siap dipublikasikan ke Vercel.
- `server/`: API Express, siap dipublikasikan ke Render.

## 1. Siapkan API TMDB
Buat akun TMDB dan ambil **API Read Access Token** dari pengaturan API.
Simpan token sebagai environment variable `TMDB_READ_TOKEN` di Render. Jangan masukkan token ke file frontend atau membagikannya secara publik.

## 2. Publikasikan server API di Render
Buat Web Service baru dari folder/repository ini:
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: `TMDB_READ_TOKEN` = token rahasia TMDB
- Environment: `CLIENT_ORIGIN` = URL website Vercel setelah tersedia

Setelah deploy, salin URL server Render, misalnya `https://sabian-movie-api.onrender.com`.

## 3. Publikasikan website di Vercel
Impor repository yang sama ke Vercel:
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL` = URL server Render (tanpa garis miring di akhir)

Deploy. Vercel akan memberikan alamat gratis `*.vercel.app`. Nama yang diinginkan mungkin sudah dipakai pengguna lain.

## Catatan
TMDB menyediakan metadata dan poster, bukan hak siar film. Tombol “Cari tontonan legal” hanya membuka pencarian JustWatch Indonesia atau kanal resmi YouTube; ketersediaan tiap judul bergantung wilayah dan penyedia. Aplikasi ini tidak meng-host atau membagikan salinan film.
