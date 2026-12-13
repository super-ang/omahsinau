import { CATEGORY_CATALOG, COURSE_CATALOG } from './course-catalog';
import { COURSES } from './courses';

describe('Course data', () => {
  it('links every package to a category in the catalog', () => {
    const categoryIds = CATEGORY_CATALOG.flatMap((category) => category.packageIds);
    expect(categoryIds).toEqual(COURSE_CATALOG.map((course) => course.id));
    expect(CATEGORY_CATALOG.length).toBe(5);

    for (const course of COURSES) {
      expect(course.category.packageIds).toContain(course.id);
    }
  });

  it('keeps the catalog in sync and builds ten-question materials', () => {
    expect(COURSES.map((course) => course.id)).toEqual(COURSE_CATALOG.map((course) => course.id));

    for (const course of COURSES) {
      expect(course.materials.map((material) => material.id)).toEqual(course.materialIds);
      expect(course.materials.length).toBe(course.materialIds.length);
      expect(course.examQuestionCount).toBe(course.subject.questions.length);
      expect(course.examDurationMinutes).toBe(course.subject.durationMinutes);

      for (const material of course.materials) {
        expect(material.questions.length, material.id).toBe(10);
        expect(new Set(material.questions.map((question) => question.id)).size, material.id).toBe(10);
        expect(material.questions.every((question) => question.id)).toBe(true);
        expect(material.steps.length, material.id).toBeGreaterThan(0);
        expect(material.tips.length, material.id).toBeGreaterThan(0);
        expect(material.resources.map((resource) => resource.type), material.id).toEqual([
          'video',
          'text',
          'pdf',
          'audio',
        ]);
      }
    }
  });
});
