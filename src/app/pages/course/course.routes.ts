import type { ResolveFn, Routes } from '@angular/router';
import { findCourseInfo } from '../../data/course-catalog';
import { examGuard, materialGuard } from './course.guard';

const courseTitle =
  (stage: string): ResolveFn<string> =>
  (route) => {
    const name = findCourseInfo(route.paramMap.get('courseId'))?.name ?? 'Paket';
    return `${name} · ${stage} | Omahsinau`;
  };

export const COURSE_ROUTES: Routes = [
  {
    path: 'belajar/:courseId/materi/:materialId',
    title: courseTitle('Materi & Pembahasan'),
    canActivate: [materialGuard],
    loadComponent: () => import('../material/material-page').then((m) => m.MaterialPage),
  },
  {
    path: 'belajar/:courseId/ujian',
    title: courseTitle('Try Out'),
    canActivate: [examGuard],
    loadComponent: () => import('../exam/exam-page').then((m) => m.ExamPage),
  },
  {
    path: 'belajar/:courseId',
    pathMatch: 'full',
    title: courseTitle('Materi & Pembahasan'),
    loadComponent: () => import('./course-page').then((m) => m.CoursePage),
  },
];
