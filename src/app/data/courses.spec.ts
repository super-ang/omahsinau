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

  it('builds distinct year-specific CPNS banks', () => {
    const cpns = COURSES.filter((course) => course.categoryId === 'cpns');
    const expected = [
      { id: 'cpns-2019', count: 100, duration: 90, tkp: 35 },
      { id: 'cpns-2020', count: 100, duration: 90, tkp: 35 },
      { id: 'cpns-2024', count: 110, duration: 100, tkp: 45 },
      { id: 'cpns-2026', count: 110, duration: 100, tkp: 45 },
    ];

    expect(cpns.map((course) => course.id)).toEqual(expected.map((item) => item.id));
    for (const [index, course] of cpns.entries()) {
      expect(course.subject.questions.length).toBe(expected[index].count);
      expect(course.examQuestionCount).toBe(expected[index].count);
      expect(course.examDurationMinutes).toBe(expected[index].duration);
      expect(course.subject.questions.filter((question) => question.section === 'tkp')).toHaveLength(
        expected[index].tkp,
      );
    }

    const examSignatures = cpns.map((course) =>
      course.subject.questions.map((question) => question.id).sort().join('|'),
    );
    expect(new Set(examSignatures).size).toBe(4);

    const materialSignatures = cpns.map((course) =>
      course.materials.map((material) => material.questions.map((question) => question.id).join(',')).join('|'),
    );
    expect(new Set(materialSignatures).size).toBe(4);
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
