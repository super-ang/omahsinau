import type { ResolveFn, Routes } from '@angular/router';
import { findCategory } from './data/course-catalog';
import { MainLayout } from './layout/main-layout/main-layout';
import { COURSE_ROUTES } from './pages/course/course.routes';
import { FEATURE_PAGE_ROUTES } from './pages/feature-page.routes';

const categoryTitle: ResolveFn<string> = (route) =>
  `${findCategory(route.paramMap.get('categoryId'))?.name ?? 'Kategori tidak ditemukan'} | Omahsinau`;

export const routes: Routes = [
  {
    path: 'login',
    title: 'Masuk | Omahsinau',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Beranda | Omahsinau',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home),
      },
      {
        path: 'kategori/:categoryId',
        title: categoryTitle,
        loadComponent: () =>
          import('./pages/category/category-page').then((m) => m.CategoryPage),
      },
      ...COURSE_ROUTES,
      ...FEATURE_PAGE_ROUTES,
    ],
  },
];
