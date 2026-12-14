// Loads every course in src/courses/<slug>/ (course.json + lessons/*.md).
// To add a course: copy the folder of an existing course and edit course.json and the lessons.
const courseFiles = import.meta.glob("../courses/*/course.json", { eager: true, import: "default" });
const lessonFiles = import.meta.glob("../courses/*/lessons/*.md", { eager: true });

const slugFrom = (path, depthFromEnd) => path.split("/").at(-depthFromEnd);

export const courses = Object.entries(courseFiles)
  .map(([path, data]) => {
    const slug = slugFrom(path, 2);
    let n = 0;
    const modules = data.modules.map((mod, m) => ({
      ...mod,
      number: m + 1,
      lessons: mod.lessons.map((lessonSlug, l) => {
        const file = lessonFiles[`../courses/${slug}/lessons/${lessonSlug}.md`];
        n += 1;
        return {
          slug: lessonSlug,
          code: `${m + 1}.${l + 1}`,
          index: n,
          title: file?.frontmatter.title ?? lessonSlug,
          summary: file?.frontmatter.summary ?? "",
          minutes: file?.frontmatter.minutes,
          video: file?.frontmatter.video,
          ready: Boolean(file),
          Content: file?.Content,
        };
      }),
    }));
    const lessons = modules.flatMap((mod) => mod.lessons.map((l) => ({ ...l, module: mod })));
    const minutes = lessons.reduce((sum, l) => sum + (l.minutes ?? 0), 0);
    return { ...data, slug, modules, lessons, minutes };
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const getCourse = (slug) => courses.find((c) => c.slug === slug);
export const coursesFor = (subjectSlug) => courses.filter((c) => c.subject === subjectSlug);
