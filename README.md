# PointSpaceGadget

Fondasi awal website company profile PointSpaceGadget menggunakan Vue 3, Vite, Tailwind CSS, Node.js, Express, dan PostgreSQL.

## Struktur

```text
backend/
  database/schema.sql   # tabel awal untuk pesan kontak
  src/db.js             # koneksi PostgreSQL
  src/server.js         # API Express
  .env.example          # contoh konfigurasi backend
frontend/
  src/
    App.vue           # halaman Vue awal
    main.js           # entry point Vue
  index.html
  vite.config.js
```

## Persiapan lokal

Persyaratan: Node.js 20+ dan PostgreSQL.

1. Buat database bernama `pointspacegadget` di PostgreSQL.
2. Terapkan skema awal:

```sh
psql -d pointspacegadget -f backend/database/schema.sql
```

3. Siapkan backend:

```sh
cd backend
cp .env.example .env
npm install
npm run dev
```

Sesuaikan `DATABASE_URL` di `backend/.env` dengan konfigurasi PostgreSQL Anda.

4. Di terminal lain, jalankan frontend:

```sh
cd frontend
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`). Endpoint `GET /api/health` memeriksa API dan koneksi database.

## Build frontend

```sh
cd frontend
npm run build
```

Hasil production tersedia di `frontend/dist`. Deploy frontend dan API Node.js sebagai layanan terpisah atau atur reverse proxy pada web server.
