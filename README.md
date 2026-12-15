# Modul 8 — Next.js 16, Autentikasi & Proteksi Halaman

Aplikasi praktikum Pemrograman Web Modul 8 menggunakan **Next.js 16 (App Router)**, **Prisma**,
**MySQL (Laragon)**, **Tailwind CSS 4**, dan autentikasi berbasis **cookie sesi** `praktikum_session`.

## Struktur proyek

```
modul-8/
├── .env.example                     # contoh variabel environment (tanpa kredensial)
├── proxy.ts                         # proteksi rute /dashboard & /dashboard/profile
├── prisma/schema.prisma             # model User + kolom nim
└── src/
    ├── actions/auth.ts              # registerAction, loginAction, logoutAction
    ├── app/
    │   ├── page.tsx                 # beranda
    │   ├── register/page.tsx        # formulir registrasi (dengan NIM)
    │   ├── login/page.tsx           # halaman masuk
    │   └── dashboard/
    │       ├── page.tsx             # dashboard (informasi sesi aktif)
    │       └── profile/page.tsx     # halaman profil terproteksi
    └── lib/prisma.ts                # Prisma Client singleton
```

## Tugas Terstruktur (BAB 3)

1. **Kolom NIM pada model User** — `nim String?` di `prisma/schema.prisma`, disinkronkan ke MySQL
   dengan `npx prisma db push`, serta diisi melalui formulir `/register` dan `registerAction`.
2. **Halaman profil terproteksi `/dashboard/profile`** — membaca cookie `praktikum_session` dan
   menampilkan Nama Lengkap, NIM, Email, dan Hak Akses. Rute ini otomatis diblokir `proxy.ts`
   (matcher `/dashboard/:path*`) jika diakses sebelum login.
3. **`.env.example`** — memuat struktur `DATABASE_URL`, `APP_NAME`, dan `SESSION_SECRET` tanpa
   nilai kredensial sensitif.

## Cara menjalankan

1. **Nyalakan MySQL Laragon** — klik **Start All**, pastikan MySQL berjalan pada Port 3306, lalu
   buat database `db_praktikum_modul8` (HeidiSQL: klik kanan koneksi → Create new → Database).

2. **Salin konfigurasi environment**

   ```bash
   copy .env.example .env
   ```

   Sesuaikan `DATABASE_URL`, misalnya:

   ```env
   DATABASE_URL="mysql://root:@127.0.0.1:3306/db_praktikum_modul8"
   APP_NAME="Portal Praktikum Web Next.js"
   SESSION_SECRET="kunci-rahasia-praktikum-itg-2026"
   ```

3. **Install dependensi**

   ```bash
   npm install
   ```

4. **Sinkronkan skema ke database** (sekaligus membuat tabel `User` dan kolom `nim`)

   ```bash
   npx prisma db push
   ```

5. **Jalankan aplikasi**

   ```bash
   npm run dev
   ```

   Buka <http://localhost:3000>.

## Alur pengujian

1. Buka `/dashboard` sebelum login → `proxy.ts` mengalihkan ke `/login`.
2. Buka `/register`, isi nama, NIM (opsional), email, dan password → data tersimpan di tabel
   `User` database MySQL Laragon (cek via HeidiSQL).
3. Login melalui `/login` → cookie `praktikum_session` dibuat (`httpOnly`, `sameSite=lax`,
   `secure` saat produksi, berlaku 1 hari).
4. Buka `/dashboard` dan `/dashboard/profile` → Nama Lengkap, NIM, Email, dan Hak Akses tampil.
5. Klik **Logout**, lalu akses `/dashboard/profile` kembali → dialihkan ke `/login`.

## Catatan keamanan

- Password disimpan sebagai hash **bcrypt** (10 salt rounds), bukan teks polos.
- Cookie sesi bersifat `httpOnly` sehingga tidak dapat dibaca JavaScript klien (XSS).
- Berkas `.env` dikecualikan dari Git; hanya `.env.example` yang di-commit.

## Perintah Git pengumpulan

```bash
git add .
git commit -m "feat(modul-8): menambahkan kolom nim mysql, halaman profil terproteksi, dan env example"
git push -u origin pertemuan-8
```
