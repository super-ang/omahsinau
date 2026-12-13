import type { IconName } from '../layout/icon';
import type { Copy } from './subject-types';

/** A top-level learning category shown on the home page. */
export interface CategoryInfo {
  id: string;
  name: string;
  icon: IconName;
  tagline: Copy;
  description: Copy;
  imageUrl: string;
  imageAlt: Copy;
  /** Package ids in display order. */
  packageIds: readonly string[];
}

/** A practice package inside a category, for example "Tes CPNS 2026". */
export interface CourseInfo {
  id: string;
  categoryId: string;
  /** Question bank used by the materials and the try out. */
  subjectId: string;
  year: number;
  name: string;
  icon: IconName;
  tagline: Copy;
  description: Copy;
  imageUrl: string;
  imageAlt: Copy;
  /** Material ids in order, used by guards without loading the full question bank. */
  materialIds: readonly string[];
  examQuestionCount: number;
  examDurationMinutes: number;
}

export const BERANDA_BANNER = {
  imageUrl:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80',
  imageAlt: {
    id: 'Sekelompok orang belajar bersama di meja',
    en: 'A group of people studying together at a table',
  },
} as const;

export const CATEGORY_CATALOG: readonly CategoryInfo[] = [
  {
    id: 'cpns',
    name: 'Tes CPNS',
    icon: 'landmark',
    tagline: {
      id: 'Taklukkan SKD lewat TIU, TWK, dan TKP.',
      en: 'Master the SKD through TIU, TWK, and TKP.',
    },
    description: {
      id: 'Empat paket latihan dari 2019 sampai 2026, lengkap dengan materi, pembahasan, dan try out.',
      en: 'Four practice packages from 2019 to 2026, complete with materials, explanations, and try outs.',
    },
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Monumen_Nasional%2C_Jakarta%2C_Indonesia.jpg/1280px-Monumen_Nasional%2C_Jakarta%2C_Indonesia.jpg',
    imageAlt: {
      id: 'Monumen Nasional (Monas) di Jakarta',
      en: 'The National Monument (Monas) in Jakarta',
    },
    packageIds: ['cpns-2019', 'cpns-2020', 'cpns-2024', 'cpns-2026'],
  },
  {
    id: 'psikotest',
    name: 'Psikotest Online',
    icon: 'shapes',
    tagline: {
      id: 'Asah logika, deret, dan kemampuan verbal.',
      en: 'Sharpen logic, series, and verbal skills.',
    },
    description: {
      id: 'Paket psikotes kognitif dengan materi bertahap, pembahasan, dan try out berwaktu.',
      en: 'Cognitive psychological-test packages with progressive materials, explanations, and timed try outs.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1494059980473-813e73ee784b?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      id: 'Potongan puzzle berwarna-warni',
      en: 'Colorful jigsaw puzzle pieces',
    },
    packageIds: ['psikotest-2024', 'psikotest-2026'],
  },
  {
    id: 'toefl',
    name: 'TOEFL',
    icon: 'language',
    tagline: {
      id: 'Kuasai Structure dan Written Expression.',
      en: 'Master Structure and Written Expression.',
    },
    description: {
      id: 'Paket TOEFL ITP dengan materi tata bahasa, contoh soal, pembahasan, dan try out.',
      en: 'TOEFL ITP packages with grammar materials, sample questions, explanations, and try outs.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      id: 'Buku terbuka dan kacamata di atas meja belajar',
      en: 'An open book and glasses on a study desk',
    },
    packageIds: ['toefl-2023', 'toefl-2025'],
  },
  {
    id: 'sma12',
    name: 'SMA Kelas 12',
    icon: 'book',
    tagline: {
      id: 'Siapkan ujian sekolah dan seleksi masuk.',
      en: 'Prepare for school exams and university admission.',
    },
    description: {
      id: 'Paket Matematika dan Bahasa Indonesia untuk kelas 12, lengkap dengan pembahasan dan try out.',
      en: 'Mathematics and Indonesian language packages for grade 12, complete with explanations and try outs.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      id: 'Suasana kelas dengan papan tulis',
      en: 'A classroom with a whiteboard',
    },
    packageIds: ['sma12-2024', 'sma12-2026'],
  },
  {
    id: 'simakui',
    name: 'SIMAK UI',
    icon: 'file',
    tagline: {
      id: 'Latih TPA dan Bahasa Inggris untuk SIMAK UI.',
      en: 'Practise TPA and English for the SIMAK UI entrance test.',
    },
    description: {
      id: 'Paket seleksi masuk UI dengan materi TPA dan Bahasa Inggris serta try out berwaktu.',
      en: 'University of Indonesia admission packages with TPA and English materials plus timed try outs.',
    },
    imageUrl:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
    imageAlt: {
      id: 'Seseorang menulis catatan belajar',
      en: 'A person writing study notes',
    },
    packageIds: ['simakui-2023', 'simakui-2025'],
  },
];

const CPNS_IMAGE = CATEGORY_CATALOG[0].imageUrl;
const CPNS_IMAGE_ALT = CATEGORY_CATALOG[0].imageAlt;
const PSIKOTEST_IMAGE = CATEGORY_CATALOG[1].imageUrl;
const PSIKOTEST_IMAGE_ALT = CATEGORY_CATALOG[1].imageAlt;
const TOEFL_IMAGE = CATEGORY_CATALOG[2].imageUrl;
const TOEFL_IMAGE_ALT = CATEGORY_CATALOG[2].imageAlt;
const SMA_IMAGE = CATEGORY_CATALOG[3].imageUrl;
const SMA_IMAGE_ALT = CATEGORY_CATALOG[3].imageAlt;
const SIMAK_IMAGE = CATEGORY_CATALOG[4].imageUrl;
const SIMAK_IMAGE_ALT = CATEGORY_CATALOG[4].imageAlt;

export const COURSE_CATALOG: readonly CourseInfo[] = [
  {
    id: 'cpns-2019',
    categoryId: 'cpns',
    subjectId: 'cpns-2019',
    year: 2019,
    name: 'Tes CPNS 2019',
    icon: 'landmark',
    tagline: {
      id: 'Format SKD 100 soal dalam 90 menit.',
      en: 'The 100-question SKD format in 90 minutes.',
    },
    description: {
      id: 'Materi TIU, TWK, dan TKP dengan 10 soal pembahasan per materi, lalu try out 100 soal (30 TWK, 35 TIU, 35 TKP).',
      en: 'TIU, TWK, and TKP materials with 10 explanation questions each, then a 100-question try out (30 TWK, 35 TIU, 35 TKP).',
    },
    imageUrl: CPNS_IMAGE,
    imageAlt: CPNS_IMAGE_ALT,
    materialIds: ['tiu', 'twk', 'tkp'],
    examQuestionCount: 100,
    examDurationMinutes: 90,
  },
  {
    id: 'cpns-2020',
    categoryId: 'cpns',
    subjectId: 'cpns-2020',
    year: 2020,
    name: 'Tes CPNS 2020',
    icon: 'landmark',
    tagline: {
      id: 'Latihan SKD 100 soal dengan variasi soal 2020.',
      en: '100-question SKD practice with 2020 question variations.',
    },
    description: {
      id: 'Materi TIU, TWK, dan TKP dengan 10 soal pembahasan per materi, lalu try out 100 soal (30 TWK, 35 TIU, 35 TKP).',
      en: 'TIU, TWK, and TKP materials with 10 explanation questions each, then a 100-question try out (30 TWK, 35 TIU, 35 TKP).',
    },
    imageUrl: CPNS_IMAGE,
    imageAlt: CPNS_IMAGE_ALT,
    materialIds: ['tiu', 'twk', 'tkp'],
    examQuestionCount: 100,
    examDurationMinutes: 90,
  },
  {
    id: 'cpns-2024',
    categoryId: 'cpns',
    subjectId: 'cpns-2024',
    year: 2024,
    name: 'Tes CPNS 2024',
    icon: 'landmark',
    tagline: {
      id: 'Komposisi resmi SKD 2024: 110 soal dalam 100 menit.',
      en: 'The official 2024 SKD composition: 110 questions in 100 minutes.',
    },
    description: {
      id: 'Materi TIU, TWK, dan TKP dengan 10 soal pembahasan per materi, lalu try out 110 soal (30 TWK, 35 TIU, 45 TKP).',
      en: 'TIU, TWK, and TKP materials with 10 explanation questions each, then a 110-question try out (30 TWK, 35 TIU, 45 TKP).',
    },
    imageUrl: CPNS_IMAGE,
    imageAlt: CPNS_IMAGE_ALT,
    materialIds: ['tiu', 'twk', 'tkp'],
    examQuestionCount: 110,
    examDurationMinutes: 100,
  },
  {
    id: 'cpns-2026',
    categoryId: 'cpns',
    subjectId: 'cpns-2026',
    year: 2026,
    name: 'Tes CPNS 2026',
    icon: 'landmark',
    tagline: {
      id: 'Kisi-kisi terbaru: Empat Konsensus, penalaran induktif, dan matriks.',
      en: 'The latest kisi-kisi: Four National Consensus values, inductive and matrix reasoning.',
    },
    description: {
      id: 'Materi TIU, TWK, dan TKP dengan 10 soal pembahasan per materi, lalu try out 110 soal (30 TWK, 35 TIU, 45 TKP).',
      en: 'TIU, TWK, and TKP materials with 10 explanation questions each, then a 110-question try out (30 TWK, 35 TIU, 45 TKP).',
    },
    imageUrl: CPNS_IMAGE,
    imageAlt: CPNS_IMAGE_ALT,
    materialIds: ['tiu', 'twk', 'tkp'],
    examQuestionCount: 110,
    examDurationMinutes: 100,
  },
  {
    id: 'psikotest-2024',
    categoryId: 'psikotest',
    subjectId: 'psikotest',
    year: 2024,
    name: 'Psikotest 2024',
    icon: 'shapes',
    tagline: {
      id: 'Asah deret, verbal, dan penalaran ala tes 2024.',
      en: 'Sharpen series, verbal, and reasoning skills with the 2024 test style.',
    },
    description: {
      id: 'Tiga materi kognitif dengan 10 soal pembahasan per materi, lalu try out 40 soal.',
      en: 'Three cognitive materials with 10 explanation questions each, then a 40-question try out.',
    },
    imageUrl: PSIKOTEST_IMAGE,
    imageAlt: PSIKOTEST_IMAGE_ALT,
    materialIds: ['deret', 'verbal', 'penalaran'],
    examQuestionCount: 40,
    examDurationMinutes: 30,
  },
  {
    id: 'psikotest-2026',
    categoryId: 'psikotest',
    subjectId: 'psikotest',
    year: 2026,
    name: 'Psikotest 2026',
    icon: 'shapes',
    tagline: {
      id: 'Latihan psikotes kognitif dengan pola terbaru.',
      en: 'Cognitive psychological-test practice with the latest pattern.',
    },
    description: {
      id: 'Tiga materi kognitif dengan 10 soal pembahasan per materi, lalu try out 40 soal.',
      en: 'Three cognitive materials with 10 explanation questions each, then a 40-question try out.',
    },
    imageUrl: PSIKOTEST_IMAGE,
    imageAlt: PSIKOTEST_IMAGE_ALT,
    materialIds: ['deret', 'verbal', 'penalaran'],
    examQuestionCount: 40,
    examDurationMinutes: 30,
  },
  {
    id: 'toefl-2023',
    categoryId: 'toefl',
    subjectId: 'toefl',
    year: 2023,
    name: 'TOEFL ITP 2023',
    icon: 'language',
    tagline: {
      id: 'Latih Structure dan Written Expression format 2023.',
      en: 'Practise Structure and Written Expression in the 2023 format.',
    },
    description: {
      id: 'Dua materi tata bahasa dengan 10 soal pembahasan per materi, lalu try out 40 soal.',
      en: 'Two grammar materials with 10 explanation questions each, then a 40-question try out.',
    },
    imageUrl: TOEFL_IMAGE,
    imageAlt: TOEFL_IMAGE_ALT,
    materialIds: ['structure', 'written'],
    examQuestionCount: 40,
    examDurationMinutes: 25,
  },
  {
    id: 'toefl-2025',
    categoryId: 'toefl',
    subjectId: 'toefl',
    year: 2025,
    name: 'TOEFL ITP 2025',
    icon: 'language',
    tagline: {
      id: 'Latih Structure dan Written Expression format 2025.',
      en: 'Practise Structure and Written Expression in the 2025 format.',
    },
    description: {
      id: 'Dua materi tata bahasa dengan 10 soal pembahasan per materi, lalu try out 40 soal.',
      en: 'Two grammar materials with 10 explanation questions each, then a 40-question try out.',
    },
    imageUrl: TOEFL_IMAGE,
    imageAlt: TOEFL_IMAGE_ALT,
    materialIds: ['structure', 'written'],
    examQuestionCount: 40,
    examDurationMinutes: 25,
  },
  {
    id: 'sma12-2024',
    categoryId: 'sma12',
    subjectId: 'sma12',
    year: 2024,
    name: 'SMA Kelas 12 2024',
    icon: 'book',
    tagline: {
      id: 'Materi Matematika dan Bahasa Indonesia kelas 12.',
      en: 'Grade-12 Mathematics and Indonesian language materials.',
    },
    description: {
      id: 'Dua materi dengan 10 soal pembahasan per materi, lalu try out 20 soal.',
      en: 'Two materials with 10 explanation questions each, then a 20-question try out.',
    },
    imageUrl: SMA_IMAGE,
    imageAlt: SMA_IMAGE_ALT,
    materialIds: ['matematika', 'bahasa'],
    examQuestionCount: 20,
    examDurationMinutes: 30,
  },
  {
    id: 'sma12-2026',
    categoryId: 'sma12',
    subjectId: 'sma12',
    year: 2026,
    name: 'SMA Kelas 12 2026',
    icon: 'book',
    tagline: {
      id: 'Siapkan ujian sekolah dengan soal terbaru.',
      en: 'Prepare for school exams with the latest questions.',
    },
    description: {
      id: 'Dua materi dengan 10 soal pembahasan per materi, lalu try out 20 soal.',
      en: 'Two materials with 10 explanation questions each, then a 20-question try out.',
    },
    imageUrl: SMA_IMAGE,
    imageAlt: SMA_IMAGE_ALT,
    materialIds: ['matematika', 'bahasa'],
    examQuestionCount: 20,
    examDurationMinutes: 30,
  },
  {
    id: 'simakui-2023',
    categoryId: 'simakui',
    subjectId: 'simakui',
    year: 2023,
    name: 'SIMAK UI 2023',
    icon: 'file',
    tagline: {
      id: 'Latih TPA dan Bahasa Inggris dengan pola 2023.',
      en: 'Practise TPA and English with the 2023 pattern.',
    },
    description: {
      id: 'Dua materi dengan 10 soal pembahasan per materi, lalu try out 20 soal.',
      en: 'Two materials with 10 explanation questions each, then a 20-question try out.',
    },
    imageUrl: SIMAK_IMAGE,
    imageAlt: SIMAK_IMAGE_ALT,
    materialIds: ['tpa', 'bahasa-inggris'],
    examQuestionCount: 20,
    examDurationMinutes: 30,
  },
  {
    id: 'simakui-2025',
    categoryId: 'simakui',
    subjectId: 'simakui',
    year: 2025,
    name: 'SIMAK UI 2025',
    icon: 'file',
    tagline: {
      id: 'Latih TPA dan Bahasa Inggris dengan pola 2025.',
      en: 'Practise TPA and English with the 2025 pattern.',
    },
    description: {
      id: 'Dua materi dengan 10 soal pembahasan per materi, lalu try out 20 soal.',
      en: 'Two materials with 10 explanation questions each, then a 20-question try out.',
    },
    imageUrl: SIMAK_IMAGE,
    imageAlt: SIMAK_IMAGE_ALT,
    materialIds: ['tpa', 'bahasa-inggris'],
    examQuestionCount: 20,
    examDurationMinutes: 30,
  },
];

export function findCategory(id: string | null | undefined): CategoryInfo | undefined {
  return CATEGORY_CATALOG.find((category) => category.id === id);
}

export function categoryInfo(id: string): CategoryInfo {
  const info = findCategory(id);
  if (!info) {
    throw new Error(`Unknown category "${id}".`);
  }
  return info;
}

export function findCourseInfo(id: string | null | undefined): CourseInfo | undefined {
  return COURSE_CATALOG.find((course) => course.id === id);
}

export function courseInfo(id: string): CourseInfo {
  const info = findCourseInfo(id);
  if (!info) {
    throw new Error(`Unknown package "${id}".`);
  }
  return info;
}

export function packagesInCategory(categoryId: string | null | undefined): readonly CourseInfo[] {
  const category = findCategory(categoryId);
  if (!category) {
    return [];
  }
  return category.packageIds.flatMap((id) => {
    const course = findCourseInfo(id);
    return course ? [course] : [];
  });
}
