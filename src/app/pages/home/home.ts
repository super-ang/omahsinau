import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BERANDA_BANNER,
  CATEGORY_CATALOG,
  packagesInCategory,
} from '../../data/course-catalog';
import { Copy, localize } from '../../data/subject-types';
import { Icon } from '../../layout/icon';
import { LayoutPreferences } from '../../layout/layout-preferences';
import { CourseProgressStore } from '../course/course-progress-store';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon],
  templateUrl: './home.html',
  styleUrl: './home.css',
  host: { class: 'feature-page' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  readonly preferences = inject(LayoutPreferences);
  readonly categories = CATEGORY_CATALOG;
  readonly banner = BERANDA_BANNER;
  private readonly progressStore = inject(CourseProgressStore);

  readonly summaries = computed(() => {
    const text = this.preferences.text.bind(this.preferences);
    const ready = this.progressStore.ready();
    const summaries: Record<
      string,
      { completed: number; total: number; label: string; percent: number }
    > = {};
    for (const category of this.categories) {
      const packages = packagesInCategory(category.id);
      const total = packages.reduce((sum, item) => sum + item.materialIds.length, 0);
      const completed = ready
        ? packages.reduce(
            (sum, item) => sum + this.progressStore.completedMaterialCount(item.id),
            0,
          )
        : 0;
      const percent = total ? Math.round((completed / total) * 100) : 0;
      summaries[category.id] = {
        completed,
        total,
        percent,
        label: text(
          `${packages.length} paket · ${completed} dari ${total} materi selesai.`,
          `${packages.length} packages · ${completed} of ${total} materials completed.`,
        ),
      };
    }
    return summaries;
  });

  t(copy: Copy): string {
    return localize(copy, this.preferences.language());
  }

  hideBrokenImage(event: Event): void {
    if (event.target instanceof HTMLImageElement) {
      event.target.hidden = true;
    }
  }
}
