# Torrigate — Editorial Company Profile

Starter website company profile untuk Torrigate sebagai media berbagi informasi dan edukasi seputar Jepang. Website ini **bukan** website LPK, agen rekrutmen, penyalur tenaga kerja, atau penyelenggara pemberangkatan.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Konten artikel awal dari data lokal (`lib/articles.ts`)
- Siap dikembangkan ke Supabase untuk CMS/admin

## Menjalankan secara lokal
1. Install Node.js 20 atau lebih baru.
2. Ekstrak folder proyek.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env.local`.
5. Jalankan `npm run dev`.
6. Buka `http://localhost:3000`.

## Halaman
- `/` Beranda
- `/tentang` Tentang Torrigate
- `/fokus-informasi` Fokus informasi
- `/artikel` Daftar artikel
- `/artikel/[slug]` Detail artikel
- `/kontak` Kontak

## Sebelum publikasi
- Ganti placeholder huruf T pada header/footer dengan file logo resmi Torrigate. Jangan menggambar ulang atau mengganti logo resmi.
- Tambahkan favicon dari aset logo resmi.
- Ganti gambar Unsplash dengan foto yang memiliki lisensi/izin penggunaan yang sesuai dan unggah ke `public/`.
- Tetapkan alamat email resmi, domain, dan akun sosial media.
- Verifikasi seluruh artikel dan tautan sumber resmi sebelum tayang. Artikel contoh adalah draft starter, bukan rujukan regulasi.
- Tambahkan halaman Kebijakan Privasi dan mekanisme pengelolaan cookie bila kelak mengumpulkan data pengguna.

## Pengembangan CMS Supabase (tahap berikutnya)
Starter ini sengaja menggunakan data artikel lokal agar website bisa dijalankan tanpa kredensial backend. Supabase dapat ditambahkan untuk login admin, tabel artikel, kategori, media, dan workflow publikasi setelah kredensial proyek tersedia.

## Supabase database
- Jalankan isi `supabase/schema.sql` melalui Supabase SQL Editor.
- Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`.
- Skema menyediakan kategori dan artikel, public read hanya untuk artikel published, serta tidak membuka izin tulis publik.
- Form admin/CMS belum diaktifkan. Tambahkan Supabase Auth dan operasi tulis server-side dengan pemeriksaan role sebelum menerima publikasi.


## CMS Admin aktif (Supabase)
1. Buat project Supabase, lalu jalankan seluruh `supabase/schema.sql` di SQL Editor.
2. Di Authentication > Users, buat user admin dengan email dan password.
3. Salin UUID user tersebut, lalu jalankan: `insert into public.admin_users(user_id) values ('UUID-USER-ADMIN');`
4. Salin Project URL dan anon/publishable key ke `.env.local` berdasarkan `.env.example`. Jangan pernah menaruh service_role key di browser.
5. Jalankan `npm install` lalu `npm run dev`. Buka `/admin` untuk login.
6. Buat artikel, pilih kategori, isi konten, dan pilih status Published untuk menampilkannya di website.

CMS menyediakan login Supabase Auth, allowlist admin, CRUD artikel, status draft/published/archived, kategori, upload cover image, dan metadata SEO. Halaman publik membaca artikel published dari Supabase.
