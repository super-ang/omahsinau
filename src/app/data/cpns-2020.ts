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
): readonly Question[] {
  return CPNS.questions
    .filter((question) => question.section === section && !excluded.includes(topicOf(question)))
    .slice(offset, offset + count);
}

const twk = (id: number, topic: string, prompt: string, options: string[], answer: 'A' | 'B' | 'C' | 'D' | 'E', explanation: string) =>
  single(`cpns-2020-twk-${id}`, 'twk', topic, prompt, options, answer, explanation);
const tiu = (id: number, topic: string, prompt: string, options: string[], answer: 'A' | 'B' | 'C' | 'D' | 'E', explanation: string) =>
  single(`cpns-2020-tiu-${id}`, 'tiu', topic, prompt, options, answer, explanation);
const tkp = (id: number, topic: string, prompt: string, options: [string, number][], explanation: string) =>
  weighted(`cpns-2020-tkp-${id}`, 'tkp', topic, prompt, options, explanation);

const uniqueTwk = [
  twk(1, 'Sejarah', 'Piagam Jakarta disusun oleh Panitia Sembilan pada tanggal', ['29 Mei 1945', '1 Juni 1945', '22 Juni 1945', '17 Agustus 1945', '18 Agustus 1945'], 'C',
    'Panitia Sembilan menyelesaikan Piagam Jakarta pada 22 Juni 1945 sebagai kompromi rumusan dasar negara.'),
  twk(2, 'Pilar negara', 'Lambang sila kedua Pancasila pada Garuda Pancasila adalah', ['Bintang', 'Rantai', 'Pohon beringin', 'Kepala banteng', 'Padi dan kapas'], 'B',
    'Rantai melambangkan sila kedua, Kemanusiaan yang adil dan beradab.'),
  twk(3, 'Pilar negara', 'Pernyataan "merdeka, bersatu, berdaulat, adil dan makmur" terdapat dalam Pembukaan UUD 1945 alinea', ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'], 'B',
    'Alinea kedua Pembukaan UUD 1945 menggambarkan cita-cita negara Indonesia yang merdeka, bersatu, berdaulat, adil, dan makmur.'),
  twk(4, 'Sejarah', 'Lembaga yang menetapkan dan mengesahkan UUD 1945 pertama kali adalah', ['BPUPK', 'PPKI', 'KNIP', 'MPR', 'DPR'], 'B',
    'PPKI menetapkan dan mengesahkan UUD 1945 pada 18 Agustus 1945.'),
  twk(5, 'Pilar negara', 'Hak warga negara untuk memperoleh pendidikan diatur dalam UUD 1945', ['Pasal 27 ayat (1)', 'Pasal 28A', 'Pasal 29 ayat (2)', 'Pasal 31 ayat (1)', 'Pasal 33 ayat (1)'], 'D',
    'Pasal 31 ayat (1) menyatakan setiap warga negara berhak mendapat pendidikan.'),
  twk(6, 'Pilar negara', 'Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat diatur dalam UUD 1945', ['Pasal 27 ayat (1)', 'Pasal 28A', 'Pasal 28C', 'Pasal 28E ayat (1)', 'Pasal 30 ayat (1)'], 'D',
    'Pasal 28E ayat (1) menjamin hak berserikat, berkumpul, dan mengeluarkan pendapat.'),
  twk(7, 'Sejarah', 'Sumpah Pemuda diikrarkan dalam Kongres Pemuda II di', ['Bandung', 'Jakarta', 'Surabaya', 'Yogyakarta', 'Medan'], 'B',
    'Kongres Pemuda II dilaksanakan di Jakarta pada 27-28 Oktober 1928 dan menghasilkan Sumpah Pemuda.'),
  twk(8, 'Sejarah', 'Perhimpunan Indonesia di negeri Belanda pada awalnya bernama', ['Indische Vereeniging', 'Budi Utomo', 'Sarekat Islam', 'Indische Partij', 'Partai Nasional Indonesia'], 'A',
    'Indische Vereeniging berdiri pada 1908 dan kemudian berganti nama menjadi Perhimpunan Indonesia.'),
  twk(9, 'Integritas', 'Anda menerima hadiah dari pihak yang berkepentingan dengan keputusan jabatan Anda. Tindakan yang tepat adalah', ['Menerima karena sudah menjadi kebiasaan', 'Menolak dan melaporkan pemberian tersebut', 'Menerima lalu membagikannya kepada rekan', 'Menunda keputusan agar hadiah tetap diterima', 'Meminta hadiah serupa untuk atasan'], 'B',
    'Pemberian yang berkaitan dengan jabatan berpotensi menjadi gratifikasi, sehingga harus ditolak dan dilaporkan.'),
  twk(10, 'Nasionalisme', 'Wujud nasionalisme dalam kehidupan sehari-hari adalah', ['Mengutamakan produk dalam negeri yang berkualitas', 'Menolak semua produk asing tanpa alasan', 'Menyebarkan berita yang memperburuk citra bangsa', 'Hanya bergaul dengan orang satu daerah', 'Mengabaikan aturan demi kepentingan pribadi'], 'A',
    'Nasionalisme yang sehat adalah mendukung produk dalam negeri tanpa menutup diri dari kerja sama yang saling menguntungkan.'),
];

const uniqueTiu = [
  tiu(1, 'Sinonim', 'Sinonim kata KOLABORASI adalah', ['persaingan', 'kerja sama', 'perpecahan', 'pengawasan', 'perubahan'], 'B',
    'Kolaborasi berarti kerja sama untuk mencapai tujuan bersama.'),
  tiu(2, 'Antonim', 'Antonim kata STAGNAN adalah', ['tetap', 'diam', 'berkembang', 'lambat', 'pasif'], 'C',
    'Stagnan berarti tidak berkembang, sehingga lawannya adalah berkembang.'),
  tiu(3, 'Analogi', 'PETANI : SAWAH = NELAYAN : ...', ['pasar', 'laut', 'perahu', 'ikan', 'dermaga'], 'B',
    'Petani bekerja di sawah, nelayan bekerja di laut. Hubungannya adalah profesi dan tempat kerja.'),
  tiu(4, 'Penalaran logis', 'Semua ASN wajib menjaga netralitas. Beberapa peserta pelatihan adalah ASN. Kesimpulan yang tepat adalah', ['Semua peserta pelatihan wajib menjaga netralitas', 'Beberapa peserta pelatihan wajib menjaga netralitas', 'Semua yang menjaga netralitas adalah peserta pelatihan', 'Tidak ada peserta pelatihan yang wajib menjaga netralitas', 'Tidak dapat disimpulkan'], 'B',
    'Peserta pelatihan yang merupakan ASN pasti wajib menjaga netralitas, sehingga sebagian peserta pelatihan wajib netral.'),
  tiu(5, 'Penalaran analitis', 'Rina duduk di sebelah kiri Sari. Tono duduk di sebelah kanan Sari. Siapa yang duduk paling kiri?', ['Rina', 'Sari', 'Tono', 'Rina dan Tono', 'Tidak dapat ditentukan'], 'A',
    'Urutan dari kiri adalah Rina, Sari, Tono. Jadi Rina paling kiri.'),
  tiu(6, 'Deret angka', 'Lanjutan deret 5, 11, 23, 47, 95, ... adalah', ['189', '190', '191', '192', '193'], 'C',
    'Pola setiap suku adalah dikali 2 lalu ditambah 1: 95 × 2 + 1 = 191.'),
  tiu(7, 'Aritmetika', 'Hasil dari 0,75 + 2/5 × 5 adalah', ['2,25', '2,5', '2,75', '3', '3,25'], 'C',
    'Kerjakan perkalian lebih dulu: 2/5 × 5 = 2. Lalu 0,75 + 2 = 2,75.'),
  tiu(8, 'Soal cerita', 'Mobil melaju dengan kecepatan rata-rata 80 km/jam. Waktu untuk menempuh 200 km adalah', ['2 jam', '2 jam 15 menit', '2 jam 30 menit', '2 jam 45 menit', '3 jam'], 'C',
    'Waktu = jarak ÷ kecepatan = 200 ÷ 80 = 2,5 jam, yaitu 2 jam 30 menit.'),
  tiu(9, 'Perbandingan kuantitatif', 'Perbandingan dua bilangan adalah 4 : 7 dan jumlahnya 66. Bilangan yang lebih kecil adalah', ['20', '22', '24', '26', '28'], 'C',
    'Jumlah bagian 4 + 7 = 11. Satu bagian bernilai 66 : 11 = 6, sehingga bilangan terkecil 4 × 6 = 24.'),
  tiu(10, 'Figural', 'Perhatikan pola gambar: ▲, ▲▼, ▲▼▲, ▲▼▲▼, ... Gambar berikutnya adalah', ['▲', '▲▼', '▲▼▲', '▲▼▲▼', '▲▼▲▼▲'], 'E',
    'Pola bergantian menambahkan segitiga hitam dan segitiga terbalik. Setelah empat simbol, gambar berikutnya memiliki lima simbol.'),
];

const uniqueTkp = [
  tkp(1, 'Pelayanan publik', 'Seorang ibu hamil menunggu lama di ruang layanan. Tindakan Anda adalah', [
    ['Memintanya tetap menunggu seperti warga lain', 1],
    ['Menawarkan kursi prioritas dan memeriksa apakah ia membutuhkan bantuan', 5],
    ['Mendahulukannya tanpa menjelaskan kepada warga lain', 2],
    ['Meminta petugas keamanan mengurusnya', 3],
    ['Menyarankan datang kembali saat sepi', 4],
  ], 'Pilihan B bernilai 5 karena memberi perhatian pada kelompok rentan tanpa mengabaikan prosedur.'),
  tkp(2, 'Pelayanan publik', 'Warga tidak memahami persyaratan layanan yang tertulis di pengumuman. Tindakan Anda adalah', [
    ['Menyuruhnya membaca ulang pengumuman', 1],
    ['Menjelaskan persyaratan dengan bahasa sederhana dan memberi daftar tertulis', 5],
    ['Menerima berkas yang tidak lengkap agar cepat selesai', 2],
    ['Memberikan formulir baru tanpa penjelasan', 3],
    ['Meminta warga bertanya kepada petugas lain', 4],
  ], 'Pilihan B bernilai 5 karena memastikan warga benar-benar memahami persyaratan.'),
  tkp(3, 'Jejaring kerja', 'Rekan dari unit lain tidak merespons permintaan koordinasi Anda. Tindakan Anda adalah', [
    ['Membiarkan pekerjaan tertunda', 1],
    ['Menghubunginya kembali dan menawarkan waktu diskusi yang jelas', 5],
    ['Melaporkannya ke atasan tanpa mencoba menghubungi', 2],
    ['Mengerjakan bagian unit lain tanpa kewenangan', 3],
    ['Mengirim pesan berulang tanpa menawarkan solusi', 4],
  ], 'Pilihan B bernilai 5 karena membangun komunikasi yang jelas dan solutif.'),
  tkp(4, 'Sosial budaya', 'Rekan kerja meminta waktu untuk beribadah di tengah jadwal kerja yang padat. Tindakan Anda adalah', [
    ['Menolak karena pekerjaan harus selesai', 1],
    ['Mengatur ulang tugas agar ia dapat beribadah tanpa mengganggu layanan', 5],
    ['Memintanya beribadah setelah jam kerja', 2],
    ['Mengabaikan permintaannya', 3],
    ['Menyarankan ia mengganti hari libur', 4],
  ], 'Pilihan B bernilai 5 karena menghormati hak beribadah sekaligus menjaga kelangsungan pekerjaan.'),
  tkp(5, 'Teknologi informasi', 'Data layanan hilang saat sistem mengalami gangguan. Tindakan Anda adalah', [
    ['Menunggu sistem pulih tanpa melakukan apa pun', 1],
    ['Mencatat data sementara, melapor ke tim teknis, dan memberi kabar kepada warga', 5],
    ['Meminta warga mengulang pengisian data', 2],
    ['Menutup layanan sampai data ditemukan', 3],
    ['Mencari cadangan data bersama rekan', 4],
  ], 'Pilihan B bernilai 5 karena menjaga layanan dan menangani masalah secara terkoordinasi.'),
  tkp(6, 'Profesionalisme', 'Anda mendapat tugas tambahan mendadak saat sedang menyelesaikan pekerjaan utama. Tindakan Anda adalah', [
    ['Menolak tugas tambahan karena sudah sibuk', 1],
    ['Menyusun prioritas bersama atasan dan memastikan keduanya selesai', 5],
    ['Mengerjakan tugas tambahan lalu meninggalkan pekerjaan utama', 2],
    ['Meminta rekan mengerjakan tugas tambahan', 3],
    ['Mengerjakan keduanya tanpa memberi tahu atasan', 4],
  ], 'Pilihan B bernilai 5 karena profesional dalam mengelola prioritas dan komunikasi.'),
  tkp(7, 'Jejaring kerja', 'Anda memiliki informasi penting yang dibutuhkan unit lain. Tindakan Anda adalah', [
    ['Menyimpannya karena bukan tugas Anda', 1],
    ['Membagikan informasi melalui saluran resmi dan memastikan diterima', 5],
    ['Membagikannya hanya kepada rekan dekat', 2],
    ['Menunggu sampai unit lain meminta', 3],
    ['Membagikannya di media sosial pribadi', 4],
  ], 'Pilihan B bernilai 5 karena berbagi informasi secara tepat dan sesuai kewenangan.'),
  tkp(8, 'Sosial budaya', 'Terjadi perbedaan pendapat tentang kebiasaan kerja dalam tim yang beragam. Tindakan Anda adalah', [
    ['Memaksakan kebiasaan Anda', 1],
    ['Mendengarkan semua pandangan dan menyepakati cara kerja bersama', 5],
    ['Menghindari diskusi', 2],
    ['Membiarkan atasan memutuskan tanpa masukan', 3],
    ['Memilih pandangan mayoritas tanpa mendengar minoritas', 4],
  ], 'Pilihan B bernilai 5 karena mengelola keberagaman secara inklusif dan musyawarah.'),
  tkp(9, 'Teknologi informasi', 'Kantor meminta Anda mengelola akun media sosial resmi. Tindakan Anda adalah', [
    ['Mengunggah konten pribadi agar akun aktif', 1],
    ['Mengikuti pedoman konten, menjaga etika, dan memverifikasi informasi', 5],
    ['Mengunggah semua berita tanpa memeriksa sumber', 2],
    ['Menyerahkan akun kepada rekan tanpa pengawasan', 3],
    ['Mengunggah konten hanya saat ada acara', 4],
  ], 'Pilihan B bernilai 5 karena menjaga kredibilitas dan keamanan informasi instansi.'),
  tkp(10, 'Profesionalisme', 'Anda menyadari telah melakukan kesalahan dalam laporan yang sudah dikirim. Tindakan Anda adalah', [
    ['Mendiamkannya agar tidak diketahui', 1],
    ['Mengakui kesalahan, memperbaiki laporan, dan melapor kepada atasan', 5],
    ['Menyalahkan rekan yang memeriksa laporan', 2],
    ['Mengirim laporan baru tanpa penjelasan', 3],
    ['Menunggu sampai ada yang menemukan kesalahan', 4],
  ], 'Pilihan B bernilai 5 karena menunjukkan tanggung jawab dan integritas profesional.'),
];

export const CPNS_2020: Subject = {
  id: 'cpns-2020',
  name: 'Tes CPNS 2020',
  icon: 'landmark',
  summary: {
    id: 'Latihan SKD dengan format 100 soal dan penekanan pada TWK, TIU, serta TKP versi 2020.',
    en: 'SKD practice with the 100-question format, focusing on the 2020 versions of TWK, TIU, and TKP.',
  },
  audience: {
    id: 'Pelamar CPNS yang ingin berlatih format SKD 2020.',
    en: 'CPNS applicants who want to practise the 2020 SKD format.',
  },
  durationMinutes: 90,
  questionCount: 100,
  parts: 'TWK · TIU · TKP',
  contentLanguage: 'id',
  formatNote: {
    id: 'Format SKD CPNS 2020: 100 soal (TWK 30, TIU 35, TKP 35) dalam 90 menit. Ambang batas umum TWK 65, TIU 80, TKP 126.',
    en: '2020 CPNS SKD format: 100 questions (TWK 30, TIU 35, TKP 35) in 90 minutes. General thresholds: TWK 65, TIU 80, TKP 126.',
  },
  lessons: CPNS.lessons,
  examples: CPNS.examples,
  sections: CPNS.sections.map((section) =>
    section.id === 'tkp' ? { ...section, passingScore: 126 } : section,
  ),
  questions: [
    ...uniqueTwk,
    ...shared('twk', 20, 10),
    ...uniqueTiu,
    ...shared('tiu', 25, 10),
    ...uniqueTkp,
    ...shared('tkp', 25, 17, ['Anti-radikalisme']),
  ],
};
