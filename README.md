# Omahsinau

Omahsinau adalah aplikasi latihan ujian dengan alur kategori → paket → materi. Beranda menampilkan lima kategori: Tes CPNS, Psikotest Online, TOEFL, SMA Kelas 12, dan SIMAK UI. Setiap kategori berisi beberapa paket, misalnya Tes CPNS 2019, 2020, 2024, dan 2026.

Di dalam paket ada bagian **Materi & Pembahasan** dan **Try Out Soal**. Setiap materi menyediakan video, text materi, file PDF, dan audio, lalu dilanjutkan dengan 10 contoh soal tanpa timer yang dilengkapi tombol Simpan dan Kirim. Try Out baru terbuka setelah semua materi selesai, dan waktu try out baru berjalan setelah kamu mengonfirmasi modal "Kerjakan try out sekarang?".

## Alur belajar

1. Pilih kategori di beranda.
2. Pilih paket di halaman kategori.
3. Buka materi dan pembahasan: tonton video, baca text, buka PDF, atau dengarkan audio.
4. Kerjakan 10 contoh soal di panel samping. Simpan jawaban kapan saja, lalu kirim saat siap.
5. Materi berikutnya terbuka setelah latihan dikirim. Materi yang sudah selesai tetap bisa dibuka untuk mengulas materi dan pembahasan.
6. Setelah semua materi selesai, Try Out terbuka. Soal dan waktu try out baru aktif setelah konfirmasi.

Progres materi, jawaban try out, dan waktu mulai disimpan di `localStorage` browser ini.

## Menjalankan lokal

Gunakan Node.js 24.15 atau versi 24.x yang lebih baru.

```bash
npm ci
npm start
```

Buka `http://localhost:4200/`.

## Login demo halaman lama

Route lama `/materi/:subjectId` dan `/materi/:subjectId/soal` masih tersedia dan memakai login demo:

- Username: `omahsinau`
- Password: `P@ssw0rd312`

Login ini hanya simulasi frontend. GitHub Pages menyajikan file statis, sehingga materi dan kredensial yang ada dalam bundle publik bukan proteksi akses sungguhan. Jangan gunakan akun ini untuk informasi sensitif.

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` menjalankan test, membangun aplikasi statis dengan base path `/omahsinau/`, lalu menerbitkan hasil dari branch `main`.

1. Buka **Settings → Pages** pada repo GitHub.
2. Di **Build and deployment → Source**, pilih **GitHub Actions**.
3. Push ke `main`; status deployment dapat dilihat di tab **Actions**.

Build manual untuk Pages:

```bash
npm run build:pages
```

Hasil situs berada di `dist/omahsinau/browser`. Base path tersebut sesuai untuk project site `https://super-ang.github.io/omahsinau/`.

## Referensi bank soal CPNS

Bank soal CPNS disusun sebagai soal latihan orisinal yang mengikuti kisi-kisi dan komposisi tiap tahun, bukan salinan soal ujian. Referensi yang dipakai:

- **CPNS 2019**: 100 soal (30 TWK, 35 TIU, 35 TKP) dalam 90 menit, ambang batas TWK 65, TIU 80, TKP 126. Kisi-kisi: [Kompas — Kisi-kisi Soal CPNS 2019](https://edukasi.kompas.com/read/2020/01/28/09123361/gelar-skd-ini-kisi-kisi-soal-cpns-2019-untuk-tkp-twk-dan-tiu).
- **CPNS 2020**: 100 soal (30 TWK, 35 TIU, 35 TKP) dengan variasi soal 2020; mengikuti format SKD 100 soal yang digunakan pada siklus 2019/2020.
- **CPNS 2024**: 110 soal (30 TWK, 35 TIU, 45 TKP) dalam 100 menit, ambang batas TWK 65, TIU 80, TKP 166. Dasar: [KepmenPANRB No. 321 Tahun 2024](https://data-jdih.menpan.go.id/dokumen/2024kepmenpanrb321.pdf) dan [siaran pers BKN 2021 tentang 110 soal/100 menit](https://www.bkn.go.id/wp-content/uploads/2021/08/SIARAN-PERS-Peserta-Calon-PNS-2021-akan-Berkompetisi-dalam-100-Menit-untuk-Menjawab-110-Soal-SKD-dengan-CAT-BKN.pdf).
- **CPNS 2026**: 110 soal dalam 100 menit dengan kisi-kisi terbaru: Empat Konsensus Kebangsaan, Penalaran Induktif, Penalaran Matriks, Perbandingan Kuantitatif 2–3 data, dan Adaptasi terhadap Perkembangan TIK. Dasar: [KepmenPANRB No. 674 Tahun 2026](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf) dan ringkasan perubahan [CobaPNS](https://cobatryout.id/cpns/kisi-kisi-skd).

File bank soal per tahun: `src/app/data/cpns-2019.ts`, `cpns-2020.ts`, `cpns.ts` (2024), dan `cpns-2026.ts`. Setiap paket memakai 30 soal materi yang unik untuk tahun tersebut, ditambah pemilihan soal bersama yang berbeda untuk try out.

## Menambah kategori dan paket

1. Tambahkan kategori atau paket beserta `packageIds` di `src/app/data/course-catalog.ts`.
2. Tambahkan definisi materi (ringkasan, format materi, dan soal yang dipakai) di `src/app/data/courses.ts`.
3. Tambahkan bank soal di `src/app/data/cpns.ts`, `cpns-2019.ts`, `cpns-2020.ts`, `cpns-2026.ts`, `toefl.ts`, `psikotest.ts`, `sma12.ts`, atau `simakui.ts`.
4. Daftarkan subject baru di peta `SUBJECTS` pada `src/app/data/courses.ts`.

## Validasi

```bash
npm test -- --watch=false
npm run build
npm run build:pages
```
