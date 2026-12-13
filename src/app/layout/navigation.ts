import type { IconName } from './icon';
import { CATEGORY_CATALOG } from '../data/course-catalog';

export interface NavigationItem {
  label: string;
  path: string;
  icon: IconName;
  children?: readonly NavigationItem[];
}

export const HOME_NAVIGATION: NavigationItem = { label: 'Beranda', path: '/', icon: 'dashboard' };

export const MAIN_NAVIGATION: readonly NavigationItem[] = [
  HOME_NAVIGATION,
  ...CATEGORY_CATALOG.map((category) => ({
    label: category.name,
    path: `/kategori/${category.id}`,
    icon: category.icon,
  })),
];
export const UI_ELEMENT_NAVIGATION: readonly NavigationItem[] = [];
export const COMPONENT_NAVIGATION: readonly NavigationItem[] = [];
export const EXTRAS_NAVIGATION: readonly NavigationItem[] = [];

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  ...MAIN_NAVIGATION,
  ...UI_ELEMENT_NAVIGATION,
  ...COMPONENT_NAVIGATION.flatMap((item) => item.children ?? [item]),
  ...EXTRAS_NAVIGATION,
];
