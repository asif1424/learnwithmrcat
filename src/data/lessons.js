// Loads every Markdown lesson in src/lessons/.
// To add a lesson: create src/lessons/<slug>.md with the same frontmatter as the examples.
const modules = import.meta.glob("../lessons/*.md", { eager: true });

export const lessons = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: path.split("/").pop().replace(/\.md$/, ""),
    ...mod.frontmatter,
    Content: mod.Content,
  }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title));

export const lessonsFor = (subjectSlug) => lessons.filter((l) => l.subject === subjectSlug);

// Lessons in a course, in course order.
export const lessonsForCourse = (courseSlug) =>
  lessons.filter((l) => l.course === courseSlug).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
