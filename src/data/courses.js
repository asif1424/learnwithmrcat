// Courses are edited in the admin (/keystatic) and stored in src/content/courses/<slug>.yaml.
// Each course has modules; each module lists its lessons in order.
import YAML from "yaml";

const files = import.meta.glob("../content/courses/*.yaml", { eager: true, query: "?raw", import: "default" });

export const courses = Object.entries(files)
  .map(([path, raw]) => {
    const data = YAML.parse(raw) ?? {};
    return {
      slug: path.split("/").pop().replace(/\.yaml$/, ""),
      title: data.title ?? "Untitled course",
      subtitle: data.subtitle ?? "",
      subject: data.subject,
      level: data.level,
      status: data.status ?? "published",
      order: data.order ?? 99,
      summary: data.summary ?? data.subtitle ?? "",
      outcomes: data.outcomes ?? [],
      modules: (data.modules ?? []).map((m) => ({ title: m.title ?? "", lessons: (m.lessons ?? []).filter(Boolean) })),
    };
  })
  .filter((c) => c.status !== "draft")
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export const getCourse = (slug) => courses.find((c) => c.slug === slug);
export const coursesFor = (subjectSlug) => courses.filter((c) => c.subject === subjectSlug);

// Which course (and module) a lesson belongs to.
export function courseOfLesson(lessonSlug) {
  for (const course of courses) {
    for (const [i, mod] of course.modules.entries()) {
      if (mod.lessons.includes(lessonSlug)) return { course, moduleIndex: i };
    }
  }
  return null;
}
