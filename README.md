# Misa App (Postgres) — Ready for Railway

Aplikasi CRUD Lagu Misa berbasis Node.js + Express + EJS, menggunakan **PostgreSQL**.
Semua input (judul & lirik) akan otomatis **diubah menjadi HURUF KAPITAL** saat disimpan.

## Quick start (lokal)
1. Salin `.env.example` menjadi `.env` dan isi `DATABASE_URL` (jika ingin tes lokal PostgreSQL).
2. Install:
   ```
   npm install
   ```
3. Jalankan:
   ```
   npm start
   ```
4. Buka http://localhost:3000

## Deploy to Railway (recommended)
Railway menyediakan PostgreSQL addon dan mudah dipakai.

1. **Buat repository GitHub**
   ```
   git init
   git add .
   git commit -m "initial"
   git branch -M main
   git remote add origin https://github.com/USERNAME/misa-app-postgres.git
   git push -u origin main
   ```

2. **Login Railway**
   - Buka https://railway.app dan login (rekomendasi: GitHub)

3. **New Project → Deploy from GitHub**
   - Pilih repo `misa-app-postgres` (atau nama repo kamu)
   - Railway akan mendeteksi Node.js app.

4. **Tambahkan PostgreSQL plugin**
   - Di project Railway, klik **Plugins / Add Plugin** → pilih **Postgres**.
   - Setelah plugin aktif, Railway akan membuat variabel `DATABASE_URL` di Environment Variables.

5. **Deploy**
   - Railway akan otomatis menjalankan `npm install` dan `npm start`.
   - Buka URL yang diberikan Railway. Aplikasi akan membuat tabel `lagu` otomatis saat pertama kali berjalan.

## Notes
- `NODE_ENV=production` akan membuat koneksi SSL aktif (Railway membutuhkan SSL).
- Jika ingin data bersama (multi-user), PostgreSQL sudah cocok.
- Jika butuh bantuan setting repo GitHub atau deploy, saya bantu langkah demi langkah.
