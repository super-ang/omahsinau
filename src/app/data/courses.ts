import { CPNS } from './cpns';
import { CPNS_2019 } from './cpns-2019';
import { CPNS_2020 } from './cpns-2020';
import { CPNS_2026 } from './cpns-2026';
import {
  COURSE_CATALOG,
  findCategory,
  type CategoryInfo,
  type CourseInfo,
} from './course-catalog';
import { PSIKOTEST } from './psikotest';
import { SIMAKUI } from './simakui';
import { SMA12 } from './sma12';
import type { Copy, Question, Subject } from './subject-types';
import { TOEFL } from './toefl';

export type ResourceType = 'video' | 'text' | 'pdf' | 'audio';

export interface MaterialResource {
  id: string;
  type: ResourceType;
  title: Copy;
  description?: Copy;
  /** Video, audio, or PDF location. */
  url?: string;
  /** Inline text shown for `text` resources. */
  body?: Copy;
}

export interface CourseMaterial {
  id: string;
  title: Copy;
  description: Copy;
  intro: Copy;
  steps: readonly Copy[];
  tips: readonly Copy[];
  resources: readonly MaterialResource[];
  questions: readonly Question[];
}

type MaterialSeed = Omit<CourseMaterial, 'resources'>;

export interface Course extends CourseInfo {
  subject: Subject;
  category: CategoryInfo;
  materials: readonly CourseMaterial[];
}

const SUBJECTS: Readonly<Record<string, Subject>> = {
  cpns: CPNS,
  'cpns-2019': CPNS_2019,
  'cpns-2020': CPNS_2020,
  'cpns-2024': CPNS,
  'cpns-2026': CPNS_2026,
  toefl: TOEFL,
  psikotest: PSIKOTEST,
  sma12: SMA12,
  simakui: SIMAKUI,
};

const SAMPLE_VIDEO = 'https://www.w3schools.com/html/mov_bbb.mp4';
const SAMPLE_AUDIO = 'https://www.w3schools.com/html/horse.mp3';
const SAMPLE_PDF = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

function materialResources(materialId: string, intro: Copy): readonly MaterialResource[] {
  return [
    {
      id: `${materialId}-video`,
      type: 'video',
      title: { id: 'Video materi', en: 'Lesson video' },
      description: {
        id: 'Tonton penjelasan singkat sebelum membaca langkah-langkah di bawah.',
        en: 'Watch a short explanation before reading the steps below.',
      },
      url: SAMPLE_VIDEO,
    },
    {
      id: `${materialId}-text`,
      type: 'text',
      title: { id: 'Text materi', en: 'Lesson text' },
      body: intro,
    },
    {
      id: `${materialId}-pdf`,
      type: 'pdf',
      title: { id: 'File PDF materi', en: 'Lesson PDF' },
      description: {
        id: 'Buka atau unduh rangkuman materi dalam format PDF.',
        en: 'Open or download the material summary as a PDF.',
      },
      url: SAMPLE_PDF,
    },
    {
      id: `${materialId}-audio`,
      type: 'audio',
      title: { id: 'Audio materi', en: 'Lesson audio' },
      description: {
        id: 'Dengarkan rangkuman materi sambil mengulang pelajaran.',
        en: 'Listen to the material summary while reviewing the lesson.',
      },
      url: SAMPLE_AUDIO,
    },
  ];
}

/** Samples ten questions across a section so a comprehension test covers its topics evenly. */
function pickQuestions(subject: Subject, sectionId: string, count = 10): readonly Question[] {
  const pool = subject.questions.filter((question) => question.section === sectionId);
  if (pool.length <= count) {
    return pool;
  }
  if (subject.id.startsWith('cpns')) {
    // CPNS year banks put their year-specific questions first.
    return pool.slice(0, count);
  }
  return Array.from({ length: count }, (_, index) => pool[Math.floor((index * pool.length) / count)]);
}

function materials(subject: Subject): readonly CourseMaterial[] {
  const definitions: Readonly<Record<string, readonly MaterialSeed[]>> = {
    cpns: [
      {
        id: 'tiu',
        title: { id: 'TIU — Tes Intelegensia Umum', en: 'TIU — General Intelligence Test' },
        description: {
          id: 'Latih kemampuan verbal, numerik, dan penalaran yang menjadi inti soal TIU.',
          en: 'Practise the verbal, numerical, and reasoning skills at the core of TIU questions.',
        },
        intro: {
          id: 'TIU menuntut kecepatan membaca soal dan ketepatan berhitung. Pelajari pola soal dan langkah pengerjaannya dulu, baru kerjakan 10 soal latihan.',
          en: 'TIU demands quick reading and careful calculation. Study the question patterns and method first, then attempt the 10 practice questions.',
        },
        steps: [
          {
            id: 'Kenali jenis soalnya lebih dulu: verbal (sinonim, antonim, analogi), numerik (deret, aritmetika, soal cerita), atau penalaran.',
            en: 'Identify the question type first: verbal (synonyms, antonyms, analogies), numerical (series, arithmetic, word problems), or reasoning.',
          },
          {
            id: 'Untuk soal hitungan, tulis besaran yang diketahui, tentukan operasinya, lalu periksa urutan operasi dan satuan.',
            en: 'For calculations, write down the known quantities, choose the operations, then check operation order and units.',
          },
          {
            id: 'Untuk soal verbal, tentukan makna kata atau hubungannya sebelum melihat pilihan jawaban.',
            en: 'For verbal questions, determine the word meaning or relationship before looking at the options.',
          },
          {
            id: 'Tidak ada pengurangan nilai. Jawab semua soal dan tandai yang ragu untuk dikerjakan ulang.',
            en: 'There is no penalty. Answer every question and flag uncertain ones to revisit.',
          },
        ],
        tips: [
          {
            id: 'Jika soal terasa panjang, garis bawahi informasi pentingnya dulu.',
            en: 'If a question feels long, underline the key information first.',
          },
          {
            id: 'Perkirakan jawaban sebelum menghitung agar hasil akhirnya bisa dicek kewajarannya.',
            en: 'Estimate the answer before calculating so you can sanity-check the result.',
          },
        ],
        questions: pickQuestions(subject, 'tiu'),
      },
      {
        id: 'twk',
        title: { id: 'TWK — Tes Wawasan Kebangsaan', en: 'TWK — National Insight Test' },
        description: {
          id: 'Perkuat pemahaman Pancasila, UUD 1945, sejarah kebangsaan, dan integritas ASN.',
          en: 'Strengthen your grasp of Pancasila, the 1945 Constitution, national history, and civil-service integrity.',
        },
        intro: {
          id: 'Soal TWK menguji pemahaman konsep dan hafalan yang terarah. Kenali kata kunci pada soal agar tidak tertukar dengan pilihan yang mirip.',
          en: 'TWK tests conceptual understanding and focused recall. Identify the keywords so similar-looking options do not mislead you.',
        },
        steps: [
          {
            id: 'Pelajari lima cakupan TWK: nasionalisme, integritas, bela negara, pilar negara, dan bahasa negara.',
            en: 'Study the five TWK areas: nationalism, integrity, defending the state, state pillars, and the national language.',
          },
          {
            id: 'Untuk soal pasal dan lembaga, ingat kata kunci "berwenang", "mengatur", atau "menguji" dan pasangkan dengan lembaganya.',
            en: 'For articles and institutions, remember keywords such as "authorised", "regulates", or "reviews" and pair them with the right institution.',
          },
          {
            id: 'Untuk soal sejarah, hubungkan peristiwa dengan tanggal, tokoh, dan hasilnya.',
            en: 'For history questions, link each event to its date, figures, and outcome.',
          },
          {
            id: 'Untuk soal sikap ASN, pilih opsi yang menjaga integritas, prosedur, dan kepentingan publik.',
            en: 'For civil-service attitude questions, choose the option that protects integrity, procedure, and the public interest.',
          },
        ],
        tips: [
          {
            id: 'Hafalkan pasal dan istilah kunci lewat contoh soal, bukan hanya membaca ulang.',
            en: 'Memorise key articles and terms through practice questions rather than rereading alone.',
          },
          {
            id: 'Jika dua opsi tampak benar, pilih yang paling sesuai dengan kata kunci soal.',
            en: 'If two options seem right, choose the one that matches the question keywords most closely.',
          },
        ],
        questions: pickQuestions(subject, 'twk'),
      },
      {
        id: 'tkp',
        title: { id: 'TKP — Tes Karakteristik Pribadi', en: 'TKP — Personal Character Test' },
        description: {
          id: 'Latih pengambilan sikap profesional dalam situasi pelayanan, kerja sama, dan integritas.',
          en: 'Practise professional decision-making in service, teamwork, and integrity situations.',
        },
        intro: {
          id: 'TKP tidak mencari jawaban benar-salah, tetapi menilai kualitas sikap. Pelajari cara membaca situasi dan membandingkan pilihan sebelum berlatih.',
          en: 'TKP has no right-or-wrong answers; it measures the quality of your attitude. Learn how to read each situation and compare options before practising.',
        },
        steps: [
          {
            id: 'Baca situasinya sampai selesai, lalu tentukan masalah utama yang harus diselesaikan.',
            en: 'Read the whole situation, then identify the main problem that must be solved.',
          },
          {
            id: 'Pilih sikap yang menyelesaikan tugas sekaligus menjaga aturan, pelayanan, dan kerja sama.',
            en: 'Choose the attitude that completes the task while upholding rules, service, and teamwork.',
          },
          {
            id: 'Bandingkan semua opsi. Hindari pilihan yang abai, melanggar prosedur, atau hanya mencari aman.',
            en: 'Compare every option. Avoid choices that neglect the issue, break procedure, or merely play it safe.',
          },
          {
            id: 'Ingat skornya: setiap pilihan bernilai 1 sampai 5, dan pilihan paling profesional bernilai 5.',
            en: 'Remember the scoring: every option is worth 1 to 5, and the most professional choice scores 5.',
          },
        ],
        tips: [
          {
            id: 'Bayangkan respons seorang ASN yang melayani dengan empati tanpa melanggar aturan.',
            en: 'Imagine how a civil servant would respond with empathy while following the rules.',
          },
          {
            id: 'Pilihan yang menyelesaikan masalah dan melibatkan pihak lain secara tepat biasanya bernilai tinggi.',
            en: 'Options that solve the problem and involve the right people usually score highly.',
          },
        ],
        questions: pickQuestions(subject, 'tkp'),
      },
    ],
    toefl: [
      {
        id: 'structure',
        title: { id: 'Structure — Melengkapi Kalimat', en: 'Structure — Sentence Completion' },
        description: {
          id: 'Latih pola tata bahasa yang paling sering muncul pada bagian Structure.',
          en: 'Practise the grammar patterns that appear most often in the Structure section.',
        },
        intro: {
          id: 'Structure menguji kelengkapan dan kesesuaian struktur kalimat. Biasakan menemukan subjek dan kata kerja utama sebelum melihat pilihan.',
          en: 'Structure tests whether a sentence is complete and grammatically sound. Get used to finding the main subject and verb before looking at the options.',
        },
        steps: [
          {
            id: 'Tentukan dulu apakah kalimat sudah punya subjek dan kata kerja utama.',
            en: 'First determine whether the sentence already has a subject and main verb.',
          },
          {
            id: 'Perhatikan jenis rumpang: apakah butuh klausa, frasa, preposisi, atau satu kata.',
            en: 'Identify what the blank needs: a clause, phrase, preposition, or single word.',
          },
          {
            id: 'Periksa penanda seperti despite + frasa benda, although + klausa, dan inversi setelah kata negatif.',
            en: 'Check markers such as despite + noun phrase, although + clause, and inversion after negative words.',
          },
          {
            id: 'Eliminasi opsi yang membuat kalimat punya dua subjek atau dua kata kerja.',
            en: 'Eliminate options that give the sentence two subjects or two main verbs.',
          },
        ],
        tips: [
          {
            id: 'Jika opsi berupa frasa, cek apakah rumpang membutuhkan klausa atau frasa.',
            en: 'If the options are phrases, check whether the blank needs a clause or a phrase.',
          },
          {
            id: 'Baca kalimat lengkap setelah memilih untuk memastikan strukturnya masuk akal.',
            en: 'Read the full sentence after choosing to make sure the structure makes sense.',
          },
        ],
        questions: pickQuestions(subject, 'structure'),
      },
      {
        id: 'written',
        title: { id: 'Written Expression — Menemukan Kesalahan', en: 'Written Expression — Spotting Errors' },
        description: {
          id: 'Temukan satu bagian bergaris bawah yang salah pada setiap kalimat.',
          en: 'Find the single underlined part that is grammatically wrong in each sentence.',
        },
        intro: {
          id: 'Written Expression meminta kamu menemukan satu bagian yang salah. Periksa tiap bagian bergaris bawah secara sistematis, bukan membaca cepat.',
          en: 'Written Expression asks you to find one incorrect part. Check each underlined part systematically instead of skim-reading.',
        },
        steps: [
          {
            id: 'Periksa kesesuaian subjek dan kata kerja terlebih dahulu.',
            en: 'Check subject-verb agreement first.',
          },
          {
            id: 'Periksa bentuk kata: adjective untuk kata benda, adverb untuk kata kerja.',
            en: 'Check word form: adjectives modify nouns, adverbs modify verbs.',
          },
          {
            id: 'Periksa tense, bentuk jamak atau tunggal, preposisi, dan kata hubung.',
            en: 'Check tense, singular or plural forms, prepositions, and connectors.',
          },
          {
            id: 'Setiap kalimat hanya punya satu kesalahan, jadi eliminasi bagian yang jelas benar.',
            en: 'Each sentence has only one error, so eliminate parts that are clearly correct.',
          },
        ],
        tips: [
          {
            id: 'Kalimat panjang sering menyembunyikan kesalahan kesesuaian subjek–kata kerja.',
            en: 'Long sentences often hide subject-verb agreement errors.',
          },
          {
            id: 'Jika dua opsi tampak salah, pilih yang melanggar aturan paling dasar.',
            en: 'If two options seem wrong, choose the one that breaks the most basic rule.',
          },
        ],
        questions: pickQuestions(subject, 'written'),
      },
    ],
    psikotest: [
      {
        id: 'deret',
        title: { id: 'Deret Angka & Huruf', en: 'Number & Letter Series' },
        description: {
          id: 'Kenali pola deret dari selisih, perkalian, hingga deret loncat.',
          en: 'Recognise series patterns from differences and multiplication to interleaved series.',
        },
        intro: {
          id: 'Deret menguji kemampuan menemukan pola. Jangan menebak; uji pola satu per satu dengan urutan yang jelas.',
          en: 'Series questions test pattern recognition. Do not guess; test patterns one by one in a clear order.',
        },
        steps: [
          {
            id: 'Hitung selisih antarsuku. Jika tetap, pola penjumlahan atau pengurangan sudah ketemu.',
            en: 'Calculate the differences between terms. If they are constant, you have found the addition or subtraction pattern.',
          },
          {
            id: 'Jika selisih tidak tetap, coba perkalian atau pembagian, lalu selisih tingkat dua.',
            en: 'If differences are not constant, try multiplication or division, then second-level differences.',
          },
          {
            id: 'Untuk deret huruf, ubah huruf menjadi nomor urutnya (A = 1, B = 2, dan seterusnya).',
            en: 'For letter series, convert letters to their positions (A = 1, B = 2, and so on).',
          },
          {
            id: 'Deret loncat memakai dua pola bergantian. Pisahkan suku ganjil dan suku genap.',
            en: 'Interleaved series use two alternating patterns. Separate the odd and even terms.',
          },
        ],
        tips: [
          {
            id: 'Tulis pola yang sudah dicoba agar tidak mengulang langkah yang sama.',
            en: 'Write down the patterns you have tried so you do not repeat the same step.',
          },
          {
            id: 'Periksa kembali suku terakhir dan arah pola sebelum memilih jawaban.',
            en: 'Recheck the last term and the pattern direction before choosing.',
          },
        ],
        questions: pickQuestions(subject, 'deret'),
      },
      {
        id: 'verbal',
        title: { id: 'Verbal — Sinonim, Antonim, Analogi', en: 'Verbal — Synonyms, Antonyms, Analogies' },
        description: {
          id: 'Perkuat kosakata dan kemampuan menemukan hubungan antarkata.',
          en: 'Strengthen vocabulary and your ability to spot relationships between words.',
        },
        intro: {
          id: 'Soal verbal menguji kosakata dan hubungan makna. Fokus pada arti kata, bukan bunyi atau kemiripan hurufnya.',
          en: 'Verbal questions test vocabulary and meaning relationships. Focus on what words mean, not how they sound or look.',
        },
        steps: [
          {
            id: 'Untuk sinonim dan antonim, tentukan makna kata inti terlebih dahulu.',
            en: 'For synonyms and antonyms, determine the core meaning of the word first.',
          },
          {
            id: 'Pada analogi, tulis hubungannya dalam satu kalimat: "A adalah ... bagi B".',
            en: 'For analogies, state the relationship in one sentence: "A is ... to B".',
          },
          {
            id: 'Eliminasi pilihan yang maknanya terlalu jauh atau hanya mirip sebagian.',
            en: 'Eliminate options whose meaning is too distant or only partially similar.',
          },
          {
            id: 'Jika tidak yakin, pilih pasangan yang hubungannya paling spesifik, bukan yang paling umum.',
            en: 'If unsure, choose the pair with the most specific relationship rather than the most general one.',
          },
        ],
        tips: [
          {
            id: 'Jangan tertipu kata yang bunyinya mirip tetapi maknanya berbeda.',
            en: 'Do not be fooled by words that sound similar but mean something different.',
          },
          {
            id: 'Untuk analogi, cek apakah hubungannya berlaku pada urutan yang sama.',
            en: 'For analogies, check that the relationship works in the same direction.',
          },
        ],
        questions: pickQuestions(subject, 'verbal'),
      },
      {
        id: 'penalaran',
        title: { id: 'Penalaran & Hitungan Cepat', en: 'Reasoning & Quick Arithmetic' },
        description: {
          id: 'Latih silogisme, urutan, dan hitungan cepat dengan waktu terbatas.',
          en: 'Practise syllogisms, ordering, and quick arithmetic under time pressure.',
        },
        intro: {
          id: 'Penalaran menguji ketepatan menyimpulkan dan kecepatan menghitung. Kerjakan dengan langkah singkat dan terukur.',
          en: 'Reasoning tests the accuracy of your conclusions and your calculation speed. Work in short, measurable steps.',
        },
        steps: [
          {
            id: 'Untuk silogisme, tentukan kuantor (semua/sebagian) dan gunakan modus ponens atau modus tollens.',
            en: 'For syllogisms, identify the quantifier (all/some) and use modus ponens or modus tollens.',
          },
          {
            id: 'Jangan menyimpulkan dari "q benar" bahwa "p benar". Itu kesalahan menegaskan konsekuen.',
            en: 'Do not infer "p is true" from "q is true"; that is the fallacy of affirming the consequent.',
          },
          {
            id: 'Untuk soal urutan, susun posisi dari informasi yang paling pasti, lalu tambahkan informasi lain.',
            en: 'For ordering questions, build positions from the most certain information, then add the rest.',
          },
          {
            id: 'Pada hitungan cepat, kerjakan perkalian dan pembagian sebelum penjumlahan dan pengurangan.',
            en: 'In quick arithmetic, do multiplication and division before addition and subtraction.',
          },
        ],
        tips: [
          {
            id: 'Gambar hubungan himpunan jika silogisme terasa rumit.',
            en: 'Draw set relationships if a syllogism feels complicated.',
          },
          {
            id: 'Bulatkan angka sementara lalu koreksi di akhir agar hitungan lebih cepat.',
            en: 'Round numbers temporarily, then correct at the end to calculate faster.',
          },
        ],
        questions: pickQuestions(subject, 'penalaran'),
      },
    ],
    sma12: [
      {
        id: 'matematika',
        title: { id: 'Matematika — Turunan, Limit, dan Peluang', en: 'Mathematics — Derivatives, Limits, and Probability' },
        description: {
          id: 'Ulangi rumus inti Matematika kelas 12 dan latih soal hitungan yang sering keluar.',
          en: 'Review the core grade-12 Mathematics formulas and practise common calculation questions.',
        },
        intro: {
          id: 'Soal Matematika kelas 12 menuntut ketelitian langkah. Tulis rumus yang dipakai, kerjakan per langkah, lalu periksa kembali satuan dan tanda operasinya.',
          en: 'Grade-12 Mathematics questions demand careful steps. Write the formula you use, solve step by step, then recheck units and operation signs.',
        },
        steps: [
          {
            id: 'Untuk turunan, gunakan aturan pangkat: turunan axⁿ adalah n·a·xⁿ⁻¹.',
            en: 'For derivatives, use the power rule: the derivative of axⁿ is n·a·xⁿ⁻¹.',
          },
          {
            id: 'Untuk limit bentuk 0/0, faktorkan atau sederhanakan pembilang dan penyebut terlebih dahulu.',
            en: 'For 0/0 limits, factor or simplify the numerator and denominator first.',
          },
          {
            id: 'Untuk peluang, hitung banyak kejadian yang diinginkan dibagi banyak seluruh kemungkinan.',
            en: 'For probability, divide the number of favourable outcomes by the number of all possible outcomes.',
          },
          {
            id: 'Pada soal cerita, tulis besaran yang diketahui dan yang ditanyakan sebelum menghitung.',
            en: 'In word problems, write down the known and unknown quantities before calculating.',
          },
        ],
        tips: [
          {
            id: 'Periksa kembali tanda negatif dan konstanta C pada hasil integral.',
            en: 'Recheck negative signs and the constant C in integral answers.',
          },
          {
            id: 'Gunakan nilai sudut istimewa yang sudah dihafal untuk mempercepat soal trigonometri.',
            en: 'Use memorised special-angle values to speed up trigonometry questions.',
          },
        ],
        questions: pickQuestions(subject, 'matematika'),
      },
      {
        id: 'bahasa',
        title: { id: 'Bahasa Indonesia — Ejaan dan Teks', en: 'Indonesian — Spelling and Texts' },
        description: {
          id: 'Latih kata baku, kalimat efektif, majas, dan struktur teks untuk ujian sekolah.',
          en: 'Practise standard words, effective sentences, figures of speech, and text structure for the school exam.',
        },
        intro: {
          id: 'Soal Bahasa Indonesia menguji ketelitian membaca. Kenali kata kunci pada soal, lalu bandingkan pilihan yang mirip sebelum memilih.',
          en: 'Indonesian language questions test careful reading. Identify the keywords, then compare similar options before choosing.',
        },
        steps: [
          {
            id: 'Untuk soal ejaan, ingat bentuk baku yang tercatat di KBBI dan hindari bentuk lisan.',
            en: 'For spelling questions, recall the standard KBBI forms and avoid colloquial forms.',
          },
          {
            id: 'Untuk kalimat efektif, buang kata yang berlebihan dan pastikan unsur kalimatnya lengkap.',
            en: 'For effective sentences, remove redundant words and make sure the sentence elements are complete.',
          },
          {
            id: 'Untuk majas, cocokkan ciri kalimat dengan jenis majas yang paling tepat.',
            en: 'For figures of speech, match the sentence features with the most suitable type.',
          },
          {
            id: 'Untuk teks, temukan ide pokok di kalimat utama, biasanya di awal atau akhir paragraf.',
            en: 'For texts, find the main idea in the topic sentence, usually at the start or end of the paragraph.',
          },
        ],
        tips: [
          {
            id: 'Jangan memilih jawaban karena katanya terdengar mirip; periksa maknanya.',
            en: 'Do not choose an answer just because it sounds similar; check the meaning.',
          },
          {
            id: 'Saat membaca paragraf, tandai kalimat yang memuat inti informasi.',
            en: 'While reading a paragraph, mark the sentence that carries the core information.',
          },
        ],
        questions: pickQuestions(subject, 'bahasa'),
      },
    ],
    simakui: [
      {
        id: 'tpa',
        title: { id: 'TPA — Penalaran dan Hitungan', en: 'TPA — Reasoning and Arithmetic' },
        description: {
          id: 'Latih deret, perbandingan, logika, analogi, dan hitungan cepat untuk SIMAK UI.',
          en: 'Practise series, ratios, logic, analogies, and quick arithmetic for SIMAK UI.',
        },
        intro: {
          id: 'TPA menuntut kecepatan dan ketepatan. Kerjakan soal yang mudah lebih dulu, lalu kembali ke soal yang butuh perhitungan panjang.',
          en: 'TPA demands speed and accuracy. Answer the easier questions first, then return to those that need longer calculations.',
        },
        steps: [
          {
            id: 'Untuk deret angka, tulis selisih antarsuku sebelum mencari pola lain.',
            en: 'For number series, write the differences between terms before looking for other patterns.',
          },
          {
            id: 'Untuk perbandingan, jumlahkan bagian perbandingan lalu tentukan nilai satu bagian.',
            en: 'For ratios, add the ratio parts and determine the value of one part.',
          },
          {
            id: 'Untuk logika, gambar hubungan himpunan dan jangan menambah asumsi di luar pernyataan.',
            en: 'For logic, draw the set relationships and do not add assumptions beyond the statements.',
          },
          {
            id: 'Untuk soal kerja sama, gunakan total pekerjaan dalam satuan hari-orang.',
            en: 'For work-rate problems, use total work measured in person-days.',
          },
        ],
        tips: [
          {
            id: 'Perkirakan jawaban sebelum menghitung agar hasil akhir bisa dicek kewajarannya.',
            en: 'Estimate the answer before calculating so you can sanity-check the result.',
          },
          {
            id: 'Jangan menghabiskan terlalu lama pada satu soal deret; lewati lalu kembali lagi.',
            en: 'Do not spend too long on one series question; skip it and come back later.',
          },
        ],
        questions: pickQuestions(subject, 'tpa'),
      },
      {
        id: 'bahasa-inggris',
        title: { id: 'Bahasa Inggris — Grammar dan Vocabulary', en: 'English — Grammar and Vocabulary' },
        description: {
          id: 'Perkuat grammar, kosakata, preposition, dan pemahaman kalimat bahasa Inggris.',
          en: 'Strengthen grammar, vocabulary, prepositions, and English sentence comprehension.',
        },
        intro: {
          id: 'Soal Bahasa Inggris menguji ketepatan struktur dan makna. Tentukan jenis soal lebih dulu, lalu eliminasi pilihan yang jelas salah.',
          en: 'English questions test structural accuracy and meaning. Identify the question type first, then eliminate clearly wrong options.',
        },
        steps: [
          {
            id: 'Periksa subjek dan kata kerja untuk soal subject-verb agreement.',
            en: 'Check the subject and verb for subject-verb agreement questions.',
          },
          {
            id: 'Untuk soal kosakata, tentukan makna kata dalam konteks kalimat, bukan hanya arti kamus.',
            en: 'For vocabulary questions, determine the word meaning in context, not just the dictionary definition.',
          },
          {
            id: 'Perhatikan pola setelah kata sifat dan kata kerja tertentu, misalnya interested in dan asked to.',
            en: 'Notice the patterns after specific adjectives and verbs, such as interested in and asked to.',
          },
          {
            id: 'Untuk kalimat pasif, pastikan objek menjadi subjek dan gunakan bentuk be + past participle.',
            en: 'For passive sentences, make the object the subject and use be + past participle.',
          },
        ],
        tips: [
          {
            id: 'Baca kalimat lengkap setelah memilih untuk memastikan strukturnya masuk akal.',
            en: 'Read the full sentence after choosing to make sure the structure makes sense.',
          },
          {
            id: 'Hati-hati dengan kata yang mirip, seperti good dan well.',
            en: 'Watch out for similar words, such as good and well.',
          },
        ],
        questions: pickQuestions(subject, 'bahasa-inggris'),
      },
    ],
  };
  const materialKey = subject.id.startsWith('cpns') ? 'cpns' : subject.id;
  const seeds = definitions[materialKey] ?? [];
  return seeds.map((material) => ({
    ...material,
    resources: materialResources(material.id, material.intro),
  }));
}

export const COURSES: readonly Course[] = COURSE_CATALOG.map((info) => {
  const subject = SUBJECTS[info.subjectId];
  if (!subject) {
    throw new Error(`Missing subject data for package "${info.id}".`);
  }
  const category = findCategory(info.categoryId);
  if (!category) {
    throw new Error(`Missing category "${info.categoryId}" for package "${info.id}".`);
  }
  return { ...info, subject, category, materials: materials(subject) };
});

export function findCourse(id: string | null | undefined): Course | undefined {
  return COURSES.find((course) => course.id === id);
}

export function findMaterial(course: Course, materialId: string | null | undefined): CourseMaterial | undefined {
  return course.materials.find((material) => material.id === materialId);
}

export function materialIndex(course: Course, materialId: string | null | undefined): number {
  return course.materials.findIndex((material) => material.id === materialId);
}
