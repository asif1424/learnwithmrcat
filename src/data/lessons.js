// Lessons are edited in the admin (/keystatic) and stored in src/content/lessons/<slug>.yaml.
// A lesson becomes part of a course when it is added to one of the course's modules.
import YAML from "yaml";
import { renderLesson } from "../lib/markdown.js";
import { courses, courseOfLesson } from "./courses.js";

const files = import.meta.glob("../content/lessons/*.yaml", { eager: true, query: "?raw", import: "default" });

const all = await Promise.all(
  Object.entries(files).map(async ([path, raw]) => {
    const data = YAML.parse(raw) ?? {};
    const slug = path.split("/").pop().replace(/\.yaml$/, "");
    const figures = data.figures ?? [];
    const link = courseOfLesson(slug);
    return {
      slug,
      title: data.title ?? "Untitled lesson",
      subject: data.subject ?? link?.course.subject,
      summary: data.summary ?? "",
      minutes: data.minutes,
      status: data.status ?? "published",
      video: data.video || data.videoFile || undefined,
      videoPoster: data.videoPoster || undefined,
      videoTranscript: data.videoTranscript || undefined,
      reel: data.reel || undefined,
      practice: (data.practice ?? []).filter((q) => q?.question && q.options?.length),
      course: link?.course.slug,
      moduleIndex: link?.moduleIndex,
      html: await renderLesson(data.body ?? "", figures),
    };
  }),
);

export const lessons = all
  .filter((l) => l.status !== "draft")
  .sort((a, b) => a.title.localeCompare(b.title));

const bySlug = new Map(lessons.map((l) => [l.slug, l]));
export const getLesson = (slug) => bySlug.get(slug);

export const lessonsFor = (subjectSlug) => lessons.filter((l) => l.subject === subjectSlug);

// Lessons in a course, in module order.
export const lessonsForCourse = (courseSlug) => {
  const course = courses.find((c) => c.slug === courseSlug);
  if (!course) return [];
  return course.modules.flatMap((m) => m.lessons.map((s) => bySlug.get(s)).filter(Boolean));
};
