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
  single(`cpns-2019-twk-${id}`, 'twk', topic, prompt, options, answer, explanation);
const tiu = (id: number, topic: string, prompt: string, options: string[], answer: 'A' | 'B' | 'C' | 'D' | 'E', explanation: string) =>
  single(`cpns-2019-tiu-${id}`, 'tiu', topic, prompt, options, answer, explanation);
const tkp = (id: number, topic: string, prompt: string, options: [string, number][], explanation: string) =>
  weighted(`cpns-2019-tkp-${id}`, 'tkp', topic, prompt, options, explanation);

const uniqueTwk = [
  twk(1, 'Pilar negara', 'Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD 1945 alinea', ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'], 'D',
    'Rumusan resmi Pancasila sebagai dasar negara terdapat pada alinea keempat Pembukaan UUD 1945.'),
  twk(2, 'Pilar negara', 'Lambang sila kelima Pancasila pada Garuda Pancasila adalah', ['Bintang', 'Rantai', 'Pohon beringin', 'Kepala banteng', 'Padi dan kapas'], 'E',
    'Padi dan kapas melambangkan sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia.'),
  twk(3, 'Pilar negara', 'Pernyataan bahwa kemerdekaan adalah hak segala bangsa terdapat dalam Pembukaan UUD 1945 alinea', ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'], 'A',
    'Alinea pertama Pembukaan UUD 1945 menyatakan, "Bahwa sesungguhnya kemerdekaan itu ialah hak segala bangsa."'),
  twk(4, 'Sejarah', 'UUD 1945 disahkan oleh PPKI pada tanggal', ['17 Agustus 1945', '18 Agustus 1945', '19 Agustus 1945', '1 Juni 1945', '28 Oktober 1928'], 'B',
    'PPKI mengesahkan UUD 1945 pada sidang 18 Agustus 1945, sehari setelah Proklamasi Kemerdekaan.'),
  twk(5, 'Pilar negara', 'Menurut Pasal 1 ayat (1) UUD 1945, bentuk negara Indonesia adalah', ['serikat', 'kesatuan yang berbentuk republik', 'federal', 'konfederasi', 'monarki konstitusional'], 'B',
    'Pasal 1 ayat (1) menyatakan Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik.'),
  twk(6, 'Pilar negara', 'Bahasa negara Indonesia diatur dalam UUD 1945', ['Pasal 35', 'Pasal 36', 'Pasal 36A', 'Pasal 36B', 'Pasal 37'], 'B',
    'Pasal 36 UUD 1945 menyatakan bahasa negara ialah Bahasa Indonesia.'),
  twk(7, 'Sejarah', 'Hari Kesaktian Pancasila diperingati setiap tanggal', ['1 Juni', '22 Juni', '30 September', '1 Oktober', '28 Oktober'], 'D',
    'Hari Kesaktian Pancasila diperingati 1 Oktober untuk mengenang peristiwa G30S/PKI. Tanggal 1 Juni adalah Hari Lahir Pancasila.'),
  twk(8, 'Integritas', 'Seorang vendor menawarkan hadiah kepada Anda agar kontraknya dipercepat. Sikap yang mencerminkan integritas adalah', ['Menerima hadiah karena tidak ada yang melihat', 'Menolak tawaran dan melaporkannya melalui saluran resmi', 'Menerima hadiah tetapi tetap memproses sesuai prosedur', 'Meminta hadiah diberikan setelah kontrak selesai', 'Menyarankan vendor memberikan hadiah kepada atasan'], 'B',
    'Menolak gratifikasi dan melaporkannya adalah wujud integritas serta menjaga konflik kepentingan.'),
  twk(9, 'Bela negara', 'Hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara diatur dalam UUD 1945', ['Pasal 27 ayat (1)', 'Pasal 27 ayat (2)', 'Pasal 27 ayat (3)', 'Pasal 28', 'Pasal 30 ayat (1)'], 'C',
    'Pasal 27 ayat (3) menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.'),
  twk(10, 'Nasionalisme', 'Sikap nasionalisme yang tepat di lingkungan kerja adalah', ['Mengutamakan rekan satu daerah', 'Menolak bekerja sama dengan orang dari daerah lain', 'Menghargai perbedaan dan mengutamakan kepentingan bersama', 'Menyebarkan berita yang belum terverifikasi', 'Mengabaikan aturan demi keuntungan kelompok'], 'C',
    'Nasionalisme diwujudkan dengan menjaga persatuan, menghargai perbedaan, dan mendahulukan kepentingan bersama.'),
];

const uniqueTiu = [
  tiu(1, 'Sinonim', 'Sinonim kata DEDIKASI adalah', ['pengabdian', 'penolakan', 'persaingan', 'pengawasan', 'perubahan'], 'A',
    'Dedikasi berarti pengabdian atau kesetiaan terhadap pekerjaan atau tujuan tertentu.'),
  tiu(2, 'Antonim', 'Antonim kata GIGIH adalah', ['tekun', 'cepat', 'mudah menyerah', 'kuat', 'rajin'], 'C',
    'Gigih berarti tetap bersemangat meskipun menghadapi kesulitan, sehingga lawannya adalah mudah menyerah.'),
  tiu(3, 'Analogi', 'BUKU : MEMBACA = PIANO : ...', ['mendengar', 'memainkan', 'menulis', 'melihat', 'menyanyi'], 'B',
    'Buku digunakan untuk membaca, piano digunakan untuk memainkan musik.'),
  tiu(4, 'Penalaran logis', 'Jika lulus SKD, Ani mengikuti SKB. Ani lulus SKD. Kesimpulan yang tepat adalah', ['Ani tidak mengikuti SKB', 'Ani mengikuti SKB', 'Ani mungkin tidak mengikuti SKB', 'Semua peserta SKB adalah Ani', 'Tidak dapat disimpulkan'], 'B',
    'Modus ponens: jika p maka q, p benar, maka q benar.'),
  tiu(5, 'Penalaran analitis', 'Budi lebih tua dari Cici. Dedi lebih muda dari Cici. Eka lebih tua dari Budi. Siapa yang paling muda?', ['Budi', 'Cici', 'Dedi', 'Eka', 'Tidak dapat ditentukan'], 'C',
    'Urutan usia dari tertua adalah Eka, Budi, Cici, Dedi. Jadi Dedi paling muda.'),
  tiu(6, 'Deret angka', 'Lanjutan deret 3, 6, 11, 18, 27, ... adalah', ['34', '36', '38', '40', '42'], 'C',
    'Selisihnya 3, 5, 7, 9, lalu 11. Maka 27 + 11 = 38.'),
  tiu(7, 'Aritmetika', 'Hasil dari 15% × 240 + 1/4 × 160 adalah', ['66', '70', '72', '76', '80'], 'D',
    '15% × 240 = 36 dan 1/4 × 160 = 40. Jumlahnya 76.'),
  tiu(8, 'Soal cerita', 'Sebuah barang berharga Rp250.000 didiskon 20%. Harga setelah diskon adalah', ['Rp180.000', 'Rp190.000', 'Rp200.000', 'Rp210.000', 'Rp220.000'], 'C',
    'Diskon 20% × 250.000 = 50.000, sehingga harga akhirnya 200.000.'),
  tiu(9, 'Perbandingan kuantitatif', 'Perbandingan dua bilangan adalah 3 : 5 dan selisihnya 24. Jumlah kedua bilangan adalah', ['84', '90', '96', '100', '108'], 'C',
    'Selisih 2 bagian = 24, jadi 1 bagian = 12. Jumlah 8 bagian = 96.'),
  tiu(10, 'Figural', 'Perhatikan pola gambar: ●, ●●, ●●●, ●●●●, ... Gambar berikutnya adalah', ['●', '●●', '●●●', '●●●●', '●●●●●'], 'E',
    'Jumlah bulatan bertambah satu setiap langkah, sehingga gambar berikutnya memiliki lima bulatan.'),
];

const uniqueTkp = [
  tkp(1, 'Pelayanan publik', 'Warga tunanetra datang untuk mengisi formulir layanan. Sikap Anda adalah', [
    ['Memintanya pulang dan meminta keluarga yang mengurus', 1],
    ['Mendampinginya serta membacakan formulir langkah demi langkah', 5],
    ['Mengisikan formulir untuknya tanpa menjelaskan', 3],
    ['Menyerahkan formulir dan memintanya mengisi sendiri', 2],
    ['Mengarahkannya ke loket lain', 4],
  ], 'Pilihan B bernilai 5 karena membantu langsung sekaligus memastikan warga memahami prosesnya.'),
  tkp(2, 'Pelayanan publik', 'Seorang warga marah karena antrean layanan sangat panjang. Tindakan Anda adalah', [
    ['Mendengarkan keluhannya, meminta maaf, dan menjelaskan perkiraan waktu tunggu', 5],
    ['Meminta petugas keamanan menenangkannya', 3],
    ['Mendahulukannya agar tidak membuat keributan', 2],
    ['Mengabaikannya karena banyak warga lain menunggu', 1],
    ['Memintanya menuliskan keluhan di kotak saran', 4],
  ], 'Pilihan A bernilai 5 karena meredakan keluhan dengan empati dan memberi kepastian tanpa melanggar antrean.'),
  tkp(3, 'Jejaring kerja', 'Unit lain meminta data yang Anda miliki untuk menyelesaikan laporan bersama. Tindakan Anda adalah', [
    ['Menolak karena data itu milik unit Anda', 1],
    ['Berbagi data sesuai kewenangan dan berkoordinasi dengan unit tersebut', 5],
    ['Mengirim data tanpa memeriksa kewenangannya', 2],
    ['Meminta unit lain mengurus sendiri', 3],
    ['Berbagi data setelah mendapat persetujuan atasan', 4],
  ], 'Pilihan B bernilai 5 karena kolaborasi tetap berjalan dengan memperhatikan kewenangan dan koordinasi.'),
  tkp(4, 'Sosial budaya', 'Rekan kerja baru berasal dari daerah dengan kebiasaan yang berbeda. Sikap Anda adalah', [
    ['Menghindarinya agar tidak salah paham', 1],
    ['Mempelajari kebiasaannya dan bekerja dengan saling menghormati', 5],
    ['Memintanya menyesuaikan diri tanpa bertanya', 2],
    ['Membahas kebiasaannya dengan rekan lain', 3],
    ['Membiarkannya bekerja sendiri', 4],
  ], 'Pilihan B bernilai 5 karena menghargai keberagaman dan membangun kerja sama yang inklusif.'),
  tkp(5, 'Teknologi informasi', 'Kantor Anda mulai menggunakan aplikasi layanan baru. Tindakan Anda adalah', [
    ['Menunggu sampai ada pelatihan resmi', 1],
    ['Mempelajari aplikasi tersebut dan membantu rekan yang kesulitan', 5],
    ['Meminta rekan lain mengerjakan bagian Anda', 2],
    ['Menggunakan aplikasi hanya saat diawasi', 3],
    ['Membaca panduan singkat lalu mencoba sendiri', 4],
  ], 'Pilihan B bernilai 5 karena proaktif beradaptasi dan memperkuat kemampuan tim.'),
  tkp(6, 'Profesionalisme', 'Pekerjaan Anda menumpuk menjelang tenggat. Tindakan Anda adalah', [
    ['Menyelesaikan pekerjaan yang paling mudah saja', 1],
    ['Menyusun prioritas dan menyelesaikan pekerjaan sesuai tenggat', 5],
    ['Meminta perpanjangan waktu tanpa penjelasan', 2],
    ['Membagi pekerjaan tanpa koordinasi', 3],
    ['Bekerja lembur tanpa memberi tahu atasan', 4],
  ], 'Pilihan B bernilai 5 karena tetap menyelesaikan tanggung jawab secara terencana dan profesional.'),
  tkp(7, 'Jejaring kerja', 'Terjadi salah paham dengan rekan dari unit lain saat rapat. Sikap Anda adalah', [
    ['Mendiamkannya dan menyimpan rasa tidak puas', 1],
    ['Mengajak diskusi terbuka untuk mencari solusi bersama', 5],
    ['Melaporkannya langsung tanpa klarifikasi', 2],
    ['Menyalahkan rekan di depan peserta rapat', 3],
    ['Meminta atasan memutuskan tanpa penjelasan', 4],
  ], 'Pilihan B bernilai 5 karena membuka komunikasi dan menyelesaikan akar masalah secara kolaboratif.'),
  tkp(8, 'Sosial budaya', 'Rekan kerja merayakan hari besar keagamaan yang berbeda dengan Anda. Tindakan Anda adalah', [
    ['Menghindari semua kegiatan bersama', 1],
    ['Menghormati dan menjaga ketenangan selama ia beribadah', 5],
    ['Memintanya tidak merayakan di kantor', 2],
    ['Membahas perbedaan itu di grup kerja', 3],
    ['Tetap bekerja sambil mengabaikannya', 4],
  ], 'Pilihan B bernilai 5 karena menunjukkan toleransi tanpa mengganggu hak rekan.'),
  tkp(9, 'Teknologi informasi', 'Anda menerima email mencurigakan yang meminta data pengguna layanan. Tindakan Anda adalah', [
    ['Membalas email untuk menanyakan identitas pengirim', 1],
    ['Memverifikasi pengirim dan melaporkannya ke tim keamanan informasi', 5],
    ['Meneruskan email ke rekan kerja', 2],
    ['Mengabaikan email tanpa melapor', 3],
    ['Menyimpan email untuk diperiksa nanti', 4],
  ], 'Pilihan B bernilai 5 karena melindungi data dan mengikuti prosedur keamanan informasi.'),
  tkp(10, 'Profesionalisme', 'Atasan meminta data yang belum sepenuhnya selesai diproses. Tindakan Anda adalah', [
    ['Mengirim data yang belum lengkap tanpa penjelasan', 1],
    ['Menyampaikan data yang valid dan menjelaskan bagian yang masih diproses', 5],
    ['Menunda seluruh laporan sampai sempurna', 2],
    ['Meminta rekan lain melengkapi datanya', 3],
    ['Mengirim perkiraan data sebagai data final', 4],
  ], 'Pilihan B bernilai 5 karena tetap transparan dan menyampaikan informasi yang dapat dipertanggungjawabkan.'),
];

export const CPNS_2019: Subject = {
  id: 'cpns-2019',
  name: 'Tes CPNS 2019',
  icon: 'landmark',
  summary: {
    id: 'Latihan SKD berdasarkan kisi-kisi CPNS 2019: TWK, TIU, dan TKP dengan komposisi 100 soal.',
    en: 'SKD practice based on the 2019 CPNS kisi-kisi: TWK, TIU, and TKP with 100 questions.',
  },
  audience: {
    id: 'Pelamar CPNS yang ingin berlatih format SKD 2019.',
    en: 'CPNS applicants who want to practise the 2019 SKD format.',
  },
  durationMinutes: 90,
  questionCount: 100,
  parts: 'TWK · TIU · TKP',
  contentLanguage: 'id',
  formatNote: {
    id: 'Format SKD CPNS 2019: 100 soal (TWK 30, TIU 35, TKP 35) dalam 90 menit. Ambang batas umum TWK 65, TIU 80, TKP 126.',
    en: '2019 CPNS SKD format: 100 questions (TWK 30, TIU 35, TKP 35) in 90 minutes. General thresholds: TWK 65, TIU 80, TKP 126.',
  },
  lessons: CPNS.lessons,
  examples: CPNS.examples,
  sections: CPNS.sections.map((section) =>
    section.id === 'tkp' ? { ...section, passingScore: 126 } : section,
  ),
  questions: [
    ...uniqueTwk,
    ...shared('twk', 20, 0),
    ...uniqueTiu,
    ...shared('tiu', 25, 0),
    ...uniqueTkp,
    ...shared('tkp', 25, 0, ['Anti-radikalisme']),
  ],
};
