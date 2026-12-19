# Relung Aksara

Website sastra pribadi **Andini Revi Annissa Putri** — berisi 6 puisi dan 3 cerita pendek.
Dibuat dengan React, Vite, React Router, dan Lucide React.

## Menjalankan di komputer

1. Ekstrak file `Relung-Aksara-Website.zip`.
2. Buka folder `relung-aksara` di VS Code.
3. Buka terminal (Ctrl + `) lalu jalankan:
   ```bash
   npm install
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka alamat localhost yang tampil di terminal (biasanya `http://localhost:5173`).

Prasyarat: Node.js versi 18 atau lebih baru.

## Build untuk produksi

```bash
npm run build
npm run preview   # opsional, untuk mencoba hasil build
```

Hasil build berada di folder `dist/`.

## Upload ke GitHub

1. Buat repositori baru di https://github.com/new (misalnya `relung-aksara`), tanpa README.
2. Di terminal, dari folder proyek:
   ```bash
   git init
   git add .
   git commit -m "Relung Aksara: versi pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/relung-aksara.git
   git push -u origin main
   ```
   Ganti `USERNAME` dengan nama pengguna GitHub kamu.

## Deploy ke Vercel

1. Masuk ke https://vercel.com dengan akun GitHub.
2. Klik **Add New → Project**, lalu pilih repositori `relung-aksara`.
3. Vercel otomatis mengenali Vite (Build Command `npm run build`, Output Directory `dist`).
4. Klik **Deploy**. Setelah selesai, kamu mendapat tautan publik yang bisa dibagikan.

`vercel.json` sudah disertakan agar tautan langsung ke sebuah karya (mis. `/karya/hening`) tetap berfungsi.

## Struktur penting

- `src/data/texts/*.txt` — naskah asli, satu berkas per karya (disalin apa adanya).
- `src/data/works.js` — satu sumber data karya; memuat berkas teks di atas.
- `src/data/quotes.js` — kutipan yang ditampilkan di beranda (potongan dari naskah).
- `src/pages/` — halaman; `src/components/` — komponen; `src/styles/` — CSS.
- `public/images/` — folder untuk foto penulis atau ilustrasi (opsional).

## Mengubah atau menambah karya

Edit berkas `.txt` di `src/data/texts/` (bait dan paragraf dipisah satu baris kosong),
lalu daftarkan di `src/data/works.js`. Bait puisi dan paragraf cerita akan tampil sesuai susunan berkas.

## Foto penulis

Halaman Tentang Penulis memakai ilustrasi sebagai pengganti foto. Untuk memakai foto asli,
simpan di `public/images/author/` lalu ganti komponen `Portrait` di `src/pages/About.jsx` dengan `<img>`.
