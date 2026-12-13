import { CPNS } from './cpns';
import { single, weighted, type Question, type Subject } from './subject-types';

function topicOf(question: Question): string {
  return typeof question.topic === 'string' ? question.topic : question.topic.id;
}

function shared(
  section: string,
  count: number,
  offset = 0,
  excluded: readonly string[] = [],
  topicMap: Readonly<Record<string, string>> = {},
): readonly Question[] {
  return CPNS.questions
    .filter((question) => question.section === section && !excluded.includes(topicOf(question)))
    .slice(offset, offset + count)
    .map((question) => {
      const topic = topicOf(question);
      return topicMap[topic] ? { ...question, topic: topicMap[topic] } : question;
    });
}

const twk = (id: number, topic: string, prompt: string, options: string[], answer: 'A' | 'B' | 'C' | 'D' | 'E', explanation: string) =>
  single(`cpns-2026-twk-${id}`, 'twk', topic, prompt, options, answer, explanation);
const tiu = (id: number, topic: string, prompt: string, options: string[], answer: 'A' | 'B' | 'C' | 'D' | 'E', explanation: string) =>
  single(`cpns-2026-tiu-${id}`, 'tiu', topic, prompt, options, answer, explanation);
const tkp = (id: number, topic: string, prompt: string, options: [string, number][], explanation: string) =>
  weighted(`cpns-2026-tkp-${id}`, 'tkp', topic, prompt, options, explanation);

const uniqueTwk = [
  twk(1, 'Empat konsensus kebangsaan', 'Empat Konsensus Kebangsaan terdiri atas', ['Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika', 'Pancasila, UUD 1945, GBHN, dan NKRI', 'Pancasila, Sumpah Pemuda, NKRI, dan Bhinneka Tunggal Ika', 'UUD 1945, NKRI, GBHN, dan Bahasa Indonesia', 'Pancasila, UUD 1945, TAP MPR, dan NKRI'], 'A',
    'Empat Konsensus Kebangsaan meliputi Pancasila, UUD 1945, Negara Kesatuan Republik Indonesia, dan Bhinneka Tunggal Ika.'),
  twk(2, 'Empat konsensus kebangsaan', 'Pancasila sebagai ideologi terbuka mengandung nilai dasar, nilai instrumental, dan nilai praksis. Contoh nilai instrumental adalah', ['Ketuhanan Yang Maha Esa', 'Undang-Undang Dasar 1945', 'Gotong royong di masyarakat', 'Persatuan dalam keluarga', 'Musyawarah di lingkungan kerja'], 'B',
    'Nilai instrumental adalah penjabaran nilai dasar dalam aturan hukum, salah satunya UUD 1945.'),
  twk(3, 'Empat konsensus kebangsaan', 'Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah', ['Mahkamah Agung', 'Mahkamah Konstitusi', 'Komisi Yudisial', 'MPR', 'DPR'], 'B',
    'Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945 berdasarkan Pasal 24C ayat (1).'),
  twk(4, 'Empat konsensus kebangsaan', 'Makna Negara Kesatuan Republik Indonesia adalah', ['Negara yang terdiri atas negara-negara bagian yang berdaulat', 'Negara yang kekuasaannya terpusat tanpa daerah otonom', 'Negara yang wilayahnya bersatu dengan pemerintahan pusat dan daerah otonom', 'Negara serikat yang dipimpin oleh raja', 'Negara yang tidak memiliki pemerintah daerah'], 'C',
    'NKRI adalah negara kesatuan yang pemerintahannya terbagi antara pusat dan daerah otonom dalam kerangka UUD 1945.'),
  twk(5, 'Empat konsensus kebangsaan', 'Frasa Bhinneka Tunggal Ika berasal dari kitab', ['Sutasoma', 'Negarakertagama', 'Arjunawiwaha', 'Pararaton', 'Mahabharata'], 'A',
    'Frasa tersebut berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit.'),
  twk(6, 'Bela negara', 'Undang-Undang Nomor 23 Tahun 2019 mengatur lima indikator bela negara. Salah satunya adalah', ['Memiliki jabatan tinggi di pemerintahan', 'Cinta tanah air', 'Memiliki kendaraan pribadi', 'Menguasai bahasa asing', 'Bekerja di luar negeri'], 'B',
    'Lima indikator bela negara meliputi cinta tanah air, kesadaran berbangsa dan bernegara, yakin Pancasila sebagai ideologi negara, rela berkorban, serta kemampuan awal bela negara.'),
  twk(7, 'Bahasa Indonesia', 'Kalimat berikut yang menggunakan ejaan sesuai EYD V adalah', ['Ia membeli buku, pena dan tas.', 'Ia membeli buku, pena, dan tas.', 'Ia membeli buku; pena dan tas.', 'Ia membeli buku pena dan tas.', 'Ia membeli buku, pena dan, tas.'], 'B',
    'EYD V mengatur tanda koma di antara unsur pemerincian, termasuk sebelum kata "dan" pada pemerincian tiga unsur atau lebih.'),
  twk(8, 'Integritas', 'Seorang pelanggan menawarkan uang agar berkasnya diproses lebih cepat. Tindakan yang mencerminkan integritas adalah', ['Menerima uang karena tidak merugikan siapa pun', 'Menolak uang dan memproses berkas sesuai urutan', 'Menerima lalu membagikan uang kepada rekan', 'Meminta pelanggan menambah jumlahnya', 'Menunda berkas agar pelanggan memberi lagi'], 'B',
    'Gratifikasi harus ditolak. Pelayanan dilakukan sesuai prosedur tanpa diskriminasi.'),
  twk(9, 'Nasionalisme', 'Sikap nasionalisme yang tepat saat menerima informasi di media sosial adalah', ['Meneruskan informasi yang menarik tanpa memeriksa', 'Memeriksa kebenaran informasi sebelum membagikannya', 'Membagikan informasi yang memperburuk citra bangsa', 'Mengabaikan semua informasi publik', 'Hanya membaca informasi dari grup pribadi'], 'B',
    'Nasionalisme di era digital diwujudkan dengan literasi informasi dan tidak menyebarkan hoaks.'),
  twk(10, 'Empat konsensus kebangsaan', 'Sikap yang sesuai dengan semangat Empat Konsensus Kebangsaan di lingkungan kerja adalah', ['Menolak bekerja sama dengan rekan berbeda agama', 'Mengutamakan kepentingan kelompok sendiri', 'Menghargai perbedaan dan bermusyawarah untuk kepentingan bersama', 'Memaksakan pendapat mayoritas', 'Mengabaikan aturan yang berlaku'], 'C',
    'Konsensus kebangsaan menuntut sikap menghargai perbedaan, musyawarah, dan mengutamakan kepentingan bersama.'),
];

const uniqueTiu = [
  tiu(1, 'Penalaran induktif', 'Setiap kali hujan deras, jalan di depan kantor tergenang. Hari ini hujan deras. Kesimpulan yang paling didukung adalah', ['Jalan di depan kantor pasti rusak', 'Jalan di depan kantor kemungkinan tergenang', 'Hujan akan berhenti sebentar lagi', 'Semua jalan di kota tergenang', 'Tidak dapat disimpulkan apa pun'], 'B',
    'Penalaran induktif menarik kesimpulan umum dari pola pengamatan. Pola yang berulang mendukung dugaan bahwa jalan akan tergenang.'),
  tiu(2, 'Penalaran induktif', 'Dari 20 peserta pelatihan, 18 orang menyelesaikan tugas tepat waktu. Kesimpulan umum yang paling tepat adalah', ['Semua peserta pelatihan disiplin', 'Sebagian besar peserta menyelesaikan tugas tepat waktu', 'Tidak ada peserta yang terlambat', 'Semua peserta memiliki kemampuan sama', 'Peserta yang terlambat tidak kompeten'], 'B',
    'Kesimpulan harus sesuai dengan data. Delapan belas dari dua puluh berarti sebagian besar menyelesaikan tepat waktu.'),
  tiu(3, 'Penalaran matriks', 'Perhatikan matriks 3×3 berikut. Baris pertama: ● ▲ ■. Baris kedua: ▲ ■ ●. Baris ketiga: ■ ● ?. Simbol yang tepat untuk ? adalah', ['●', '▲', '■', '◆', '×'], 'B',
    'Setiap baris dan kolom memuat ●, ▲, dan ■ masing-masing satu kali. Baris ketiga sudah memiliki ■ dan ●, sehingga simbol yang hilang adalah ▲.'),
  tiu(4, 'Penalaran matriks', 'Perhatikan pola matriks: baris pertama ▲▲ ■■ ●●; baris kedua ■■ ●● ▲▲; baris ketiga ●● ▲▲ ?. Bagian yang tepat untuk ? adalah', ['▲▲', '■■', '●●', '▲■', '●▲'], 'B',
    'Setiap baris memuat pasangan ▲▲, ■■, dan ●●. Baris ketiga sudah memiliki ●● dan ▲▲, sehingga pasangan yang hilang adalah ■■.'),
  tiu(5, 'Perbandingan kuantitatif', 'Diketahui P : Q : R = 2 : 3 : 4. Jika P + R = 18, maka nilai Q adalah', ['6', '8', '9', '10', '12'], 'C',
    'Bagian P + R = 2 + 4 = 6 bagian. Jika 6 bagian = 18, satu bagian = 3. Maka Q = 3 × 3 = 9.'),
  tiu(6, 'Deret angka tabel', 'Perhatikan tabel berikut. Baris pertama: 2, 4, 6, 8, 10. Baris kedua: 3, 6, 9, 12, ?. Angka yang tepat untuk ? adalah', ['13', '14', '15', '16', '18'], 'C',
    'Baris kedua bertambah 3 setiap kolom: 3, 6, 9, 12, lalu 15.'),
  tiu(7, 'Kecukupan data', 'Berapakah nilai x? (1) x + y = 12. (2) y = 4. Pernyataan yang cukup untuk menjawab adalah', ['Pernyataan (1) saja', 'Pernyataan (2) saja', 'Pernyataan (1) dan (2) bersama', 'Pernyataan (1) atau (2) masing-masing cukup', 'Kedua pernyataan tidak cukup'], 'C',
    'Dengan (1) saja atau (2) saja x belum dapat ditentukan. Menggabungkan keduanya menghasilkan x = 12 − 4 = 8.'),
  tiu(8, 'Soal cerita', 'Sebuah proyek direncanakan selesai dalam 12 hari oleh 8 pekerja. Setelah 3 hari, 2 pekerja berhenti. Dengan 6 pekerja, sisa pekerjaan selesai dalam', ['10 hari', '11 hari', '12 hari', '13 hari', '14 hari'], 'C',
    'Total pekerjaan 8 × 12 = 96 hari-orang. Tiga hari pertama selesai 24 hari-orang, sisa 72. Dengan 6 pekerja, waktu 72 : 6 = 12 hari.'),
  tiu(9, 'Silogisme', 'Semua pegawai yang mengikuti pelatihan lulus ujian. Sebagian pegawai mengikuti pelatihan. Kesimpulan yang tepat adalah', ['Semua pegawai lulus ujian', 'Sebagian pegawai lulus ujian', 'Tidak ada pegawai yang lulus ujian', 'Semua yang lulus ujian mengikuti pelatihan', 'Tidak dapat disimpulkan'], 'B',
    'Pegawai yang mengikuti pelatihan pasti lulus. Karena sebagian pegawai mengikuti pelatihan, sebagian pegawai lulus ujian.'),
  tiu(10, 'Penalaran analitis', 'Rapat A dilaksanakan sebelum rapat B. Rapat B sebelum rapat C. Rapat D dilaksanakan setelah rapat C. Urutan rapat dari yang paling awal adalah', ['A, B, C, D', 'A, C, B, D', 'B, A, C, D', 'D, C, B, A', 'C, B, A, D'], 'A',
    'Dari pernyataan tersebut urutannya A sebelum B, B sebelum C, dan C sebelum D, sehingga urutannya A, B, C, D.'),
];

const uniqueTkp = [
  tkp(1, 'Adaptasi terhadap perkembangan TIK', 'Instansi Anda menerapkan aplikasi layanan berbasis SPBE yang baru. Tindakan Anda adalah', [
    ['Menunggu sampai aplikasi digunakan sehari-hari', 1],
    ['Mempelajari fitur aplikasi dan membantu rekan yang belum memahami', 5],
    ['Meminta rekan lain mengoperasikan aplikasi untuk Anda', 2],
    ['Menggunakan aplikasi hanya saat diperiksa atasan', 3],
    ['Membaca panduan lalu mencoba fitur utama', 4],
  ], 'Pilihan B bernilai 5 karena proaktif menguasai teknologi baru dan memperkuat tim.'),
  tkp(2, 'Adaptasi terhadap perkembangan TIK', 'Anda menemukan data pribadi warga tersimpan di folder yang dapat diakses banyak orang. Tindakan Anda adalah', [
    ['Membiarkannya karena bukan data Anda', 1],
    ['Membatasi akses, melapor ke petugas keamanan data, dan mengikuti prosedur pelindungan data', 5],
    ['Memindahkan data ke komputer pribadi', 2],
    ['Menghapus data tanpa melapor', 3],
    ['Mengingatkan rekan secara lisan saja', 4],
  ], 'Pilihan B bernilai 5 karena melindungi data pribadi sesuai UU PDP dan prosedur instansi.'),
  tkp(3, 'Anti radikalisme', 'Anda menerima pesan berantai yang menghasut kebencian terhadap kelompok tertentu. Tindakan Anda adalah', [
    ['Meneruskannya agar orang lain waspada', 1],
    ['Memverifikasi fakta dan tidak meneruskannya, lalu melapor ke kanal resmi bila perlu', 5],
    ['Membalas pesan dengan ejekan', 2],
    ['Membiarkannya tanpa melakukan apa pun', 3],
    ['Membagikannya ke grup lain untuk meminta pendapat', 4],
  ], 'Pilihan B bernilai 5 karena menolak disinformasi dan menempuh jalur verifikasi serta pelaporan yang benar.'),
  tkp(4, 'Anti radikalisme', 'Rekan kerja mulai sering menyampaikan pandangan yang mengajak memusuhi kelompok berbeda. Sikap Anda adalah', [
    ['Mendukungnya agar tidak dianggap bermusuhan', 1],
    ['Mengajak dialog dengan sikap terbuka dan melaporkan bila mengarah pada ancaman', 5],
    ['Menjauhinya tanpa berkomunikasi', 2],
    ['Menyebarkan pandangannya ke rekan lain', 3],
    ['Mendiamkan karena bukan urusan Anda', 4],
  ], 'Pilihan B bernilai 5 karena mencegah radikalisme melalui dialog dan pelaporan yang tepat.'),
  tkp(5, 'Pelayanan publik', 'Seorang warga lansia tidak mampu menggunakan layanan daring dan meminta bantuan langsung. Tindakan Anda adalah', [
    ['Memintanya belajar sendiri', 1],
    ['Membantu mengisi data, menjelaskan prosesnya, dan memastikan ia memahami hasilnya', 5],
    ['Mengisikan semua data tanpa memberi penjelasan', 2],
    ['Menyarankan datang kembali bersama keluarga', 3],
    ['Mengarahkannya ke layanan lain', 4],
  ], 'Pilihan B bernilai 5 karena melayani kelompok rentan dengan empati dan tetap transparan.'),
  tkp(6, 'Jejaring kerja', 'Instansi Anda perlu berkoordinasi dengan instansi lain untuk menyelesaikan layanan lintas sektor. Tindakan Anda adalah', [
    ['Menunggu instansi lain menghubungi lebih dulu', 1],
    ['Menyusun kebutuhan data, menghubungi pihak terkait, dan menyepakati jadwal koordinasi', 5],
    ['Mengerjakan bagian instansi lain tanpa kewenangan', 2],
    ['Melaporkan keterlambatan tanpa mencoba berkoordinasi', 3],
    ['Mengirim surel tanpa tindak lanjut', 4],
  ], 'Pilihan B bernilai 5 karena membangun koordinasi yang terencana dan berkelanjutan.'),
  tkp(7, 'Sosial budaya', 'Tim Anda terdiri atas orang dengan latar belakang budaya yang beragam. Tindakan Anda adalah', [
    ['Meminta semua orang mengikuti kebiasaan Anda', 1],
    ['Membangun kesepakatan kerja yang menghargai perbedaan dan mendorong partisipasi', 5],
    ['Menghindari diskusi tentang budaya', 2],
    ['Membiarkan kelompok mayoritas menentukan', 3],
    ['Memisahkan anggota berdasarkan latar belakang', 4],
  ], 'Pilihan B bernilai 5 karena mengelola keberagaman secara inklusif dan produktif.'),
  tkp(8, 'Profesionalisme', 'Anda memiliki hubungan dekat dengan salah satu vendor yang mengikuti pengadaan. Tindakan Anda adalah', [
    ['Membantu vendor tersebut agar menang', 1],
    ['Menyampaikan potensi konflik kepentingan dan tidak ikut mengambil keputusan', 5],
    ['Tidak memberi tahu siapa pun', 2],
    ['Memberi informasi yang menguntungkan vendor', 3],
    ['Meminta rekan lain menilai vendor tersebut', 4],
  ], 'Pilihan B bernilai 5 karena menjaga integritas dan menghindari konflik kepentingan.'),
  tkp(9, 'Profesionalisme', 'Pekerjaan Anda menumpuk karena dua rekan sedang cuti. Tindakan Anda adalah', [
    ['Mengerjakan semampunya tanpa memberi tahu atasan', 1],
    ['Menyusun prioritas, berkoordinasi dengan atasan, dan menyelesaikan tugas penting lebih dulu', 5],
    ['Menolak semua pekerjaan tambahan', 2],
    ['Meminta pekerjaan dibagi kepada rekan yang lain', 3],
    ['Menunda pekerjaan sampai rekan kembali', 4],
  ], 'Pilihan B bernilai 5 karena mengelola beban kerja secara profesional dan transparan.'),
  tkp(10, 'Pelayanan publik', 'Warga meminta layanan di luar prosedur karena merasa sudah mendesak. Tindakan Anda adalah', [
    ['Melanggar prosedur agar warga puas', 1],
    ['Menjelaskan prosedur, mencari solusi yang sah, dan membantu mempercepat prosesnya', 5],
    ['Menolak tanpa memberi penjelasan', 2],
    ['Meminta warga menunggu tanpa kepastian', 3],
    ['Mengalihkan warga ke petugas lain', 4],
  ], 'Pilihan B bernilai 5 karena tetap melayani dengan empati tanpa melanggar aturan.'),
];

export const CPNS_2026: Subject = {
  id: 'cpns-2026',
  name: 'Tes CPNS 2026',
  icon: 'landmark',
  summary: {
    id: 'Latihan SKD sesuai kisi-kisi CPNS 2026: penalaran induktif, penalaran matriks, dan Empat Konsensus Kebangsaan.',
    en: 'SKD practice following the 2026 CPNS kisi-kisi: inductive reasoning, matrix reasoning, and the Four National Consensus values.',
  },
  audience: {
    id: 'Pelamar CPNS yang menyiapkan SKD 2026 dengan kisi-kisi terbaru.',
    en: 'CPNS applicants preparing for the 2026 SKD with the latest kisi-kisi.',
  },
  durationMinutes: 100,
  questionCount: 110,
  parts: 'TWK · TIU · TKP',
  contentLanguage: 'id',
  formatNote: {
    id: 'Format SKD CPNS 2026: 110 soal (TWK 30, TIU 35, TKP 45) dalam 100 menit. Kisi-kisi mencakup Empat Konsensus Kebangsaan, Penalaran Induktif, Penalaran Matriks, dan Adaptasi TIK.',
    en: '2026 CPNS SKD format: 110 questions (TWK 30, TIU 35, TKP 45) in 100 minutes. The kisi-kisi includes the Four National Consensus values, inductive reasoning, matrix reasoning, and ICT adaptation.',
  },
  lessons: CPNS.lessons,
  examples: CPNS.examples,
  sections: CPNS.sections,
  questions: [
    ...uniqueTwk,
    ...shared('twk', 20, 5, [], {
      'Pilar negara': 'Empat konsensus kebangsaan',
      'Bahasa negara': 'Bahasa Indonesia',
    }),
    ...uniqueTiu,
    ...shared('tiu', 25, 0, ['Analogi']),
    ...uniqueTkp,
    ...shared('tkp', 35, 0, [], {
      'Teknologi informasi': 'Adaptasi terhadap perkembangan TIK',
    }),
  ],
};
