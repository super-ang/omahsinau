import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { findCategory, packagesInCategory } from '../../data/course-catalog';
import { Copy, localize } from '../../data/subject-types';
import { Icon } from '../../layout/icon';
import { LayoutPreferences } from '../../layout/layout-preferences';
import { FeaturePage } from '../feature-page';
import { CourseProgressStore } from '../course/course-progress-store';

@Component({
  selector: 'app-category',
  imports: [FeaturePage, RouterLink, Icon],
  templateUrl: './category-page.html',
  styleUrl: '../home/home.css',
  host: { class: 'feature-page' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryPage {
  readonly preferences = inject(LayoutPreferences);
  private readonly route = inject(ActivatedRoute);
  private readonly progressStore = inject(CourseProgressStore);
  private readonly categoryId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('categoryId'))),
    { initialValue: this.route.snapshot.paramMap.get('categoryId') },
  );

  readonly category = computed(() => findCategory(this.categoryId()));
  readonly packages = computed(() => packagesInCategory(this.categoryId()));
  readonly summaries = computed(() => {
    const text = this.preferences.text.bind(this.preferences);
    const ready = this.progressStore.ready();
    const summaries: Record<
      string,
      { completed: number; total: number; label: string; percent: number }
    > = {};
    for (const course of this.packages()) {
      const total = course.materialIds.length;
      const completed = ready ? this.progressStore.completedMaterialCount(course.id) : 0;
      const percent = total ? Math.round((completed / total) * 100) : 0;
      summaries[course.id] = {
        completed,
        total,
        percent,
        label: text(
          `${completed} dari ${total} materi selesai · Try out ${course.examQuestionCount} soal.`,
          `${completed} of ${total} materials completed · ${course.examQuestionCount}-question try out.`,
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
