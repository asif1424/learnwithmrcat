// LearnWithMrCat Studio — the content admin at /keystatic.
// In the codespace it saves files directly (local mode). On the live site it saves to GitHub.
import { config, collection, fields } from "@keystatic/core";
import { subjects } from "./src/data/subjects.js";

const subjectField = fields.select({
  label: "Subject",
  options: subjects.map((s: { name: string; slug: string }) => ({ label: s.name, value: s.slug })),
  defaultValue: "mathematics",
});

const statusField = fields.select({
  label: "Status",
  description: "Drafts are saved but not shown on the website.",
  options: [
    { label: "Published", value: "published" },
    { label: "Draft", value: "draft" },
  ],
  defaultValue: "draft",
});

const LESSON_TEMPLATE = `Write a short, friendly introduction here.

## Main idea

Explain the idea. Maths goes between double dollars: $$a^2 + b^2 = c^2$$

:::definition[Key term]
Write the definition here.
:::

:::example[Worked example]
1. First step
2. Second step
3. Answer
:::

:::tip
Mr Cat's tip goes here.
:::

:::mistake
A common mistake students make.
:::

:::takeaways
- Key point 1
- Key point 2
- Key point 3
:::
`;

export default config({
  storage: import.meta.env.PROD
    ? { kind: "github", repo: "asif1424/learnwithmrcat" }
    : { kind: "local" },
  ui: {
    brand: { name: "LearnWithMrCat Studio" },
    navigation: { Content: ["courses", "lessons"] },
  },
  collections: {
    courses: collection({
      label: "Courses",
      slugField: "title",
      path: "src/content/courses/*",
      format: "yaml",
      columns: ["title"],
      schema: {
        title: fields.slug({ name: { label: "Course title" }, slug: { label: "Web address (do not change after publishing)" } }),
        subtitle: fields.text({ label: "Subtitle", description: "One short line, e.g. “Master the building blocks of all mathematics”." }),
        subject: subjectField,
        level: fields.select({
          label: "Level",
          options: [
            { label: "Beginner", value: "Beginner" },
            { label: "Intermediate", value: "Intermediate" },
            { label: "Advanced", value: "Advanced" },
          ],
          defaultValue: "Beginner",
        }),
        status: statusField,
        order: fields.integer({ label: "Order", description: "Lower numbers appear first.", defaultValue: 10 }),
        summary: fields.text({ label: "Description", multiline: true }),
        outcomes: fields.array(fields.text({ label: "Outcome" }), {
          label: "What you'll learn",
          itemLabel: (props) => props.value || "New outcome",
        }),
        modules: fields.array(
          fields.object({
            title: fields.text({ label: "Module title" }),
            lessons: fields.array(fields.relationship({ label: "Lesson", collection: "lessons" }), {
              label: "Lessons in this module (drag to reorder)",
              itemLabel: (props) => props.value ?? "Choose a lesson",
            }),
          }),
          {
            label: "Modules",
            itemLabel: (props) => props.fields.title.value || "New module",
          },
        ),
      },
    }),

    lessons: collection({
      label: "Lessons",
      slugField: "title",
      path: "src/content/lessons/*",
      format: "yaml",
      columns: ["title"],
      schema: {
        title: fields.slug({ name: { label: "Lesson title" }, slug: { label: "Web address (do not change after publishing)" } }),
        subject: subjectField,
        status: statusField,
        summary: fields.text({ label: "Summary", description: "One sentence shown on lesson cards.", multiline: true }),
        minutes: fields.integer({ label: "Reading time (minutes)", defaultValue: 5 }),

        video: fields.text({
          label: "Video link",
          description: "Paste a YouTube / YouTube Shorts / Instagram Reel / Bunny Stream link. Leave empty if you upload a file below.",
        }),
        videoFile: fields.file({
          label: "…or upload a video file (MP4, keep it under ~10 MB)",
          directory: "public/videos",
          publicPath: "/videos/",
        }),
        videoPoster: fields.image({ label: "Video cover image (optional)", directory: "public/videos", publicPath: "/videos/" }),
        videoTranscript: fields.text({ label: "Video transcript (optional)", multiline: true }),

        figures: fields.array(
          fields.object({
            image: fields.image({ label: "Image", directory: "public/images/lessons", publicPath: "/images/lessons/" }),
            caption: fields.text({ label: "Caption" }),
            alt: fields.text({ label: "Image description (for screen readers)" }),
          }),
          {
            label: "Images",
            description: "Place image 1 in the text by writing {{figure:1}} on its own line (image 2 = {{figure:2}} …). Images you don't place appear at the end.",
            itemLabel: (props) => props.fields.caption.value || "Image",
          },
        ),

        body: fields.text({
          label: "Lesson content",
          multiline: true,
          defaultValue: LESSON_TEMPLATE,
          description:
            "Markdown. ## Heading · **bold** · - list · maths $$x^2$$ · boxes: :::definition[Title] … ::: (also example, formula, tip, mistake, try, takeaways) · image: {{figure:1}}",
        }),

        practice: fields.array(
          fields.object({
            question: fields.text({ label: "Question", multiline: true }),
            options: fields.array(fields.text({ label: "Option" }), { label: "Options", itemLabel: (p) => p.value || "Option" }),
            answer: fields.integer({ label: "Correct option number (1 = first option)", defaultValue: 1 }),
            explanation: fields.text({ label: "Explanation", multiline: true }),
          }),
          {
            label: "Practice questions",
            itemLabel: (props) => props.fields.question.value || "New question",
          },
        ),
      },
    }),
  },
});
