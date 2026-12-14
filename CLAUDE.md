# LearnWithMrCat — business website

Professional website for the LearnWithMrCat education brand (Instagram @learnwith_mrcat).
Mascot: a black cat ("Mr Cat"). Subjects: Mathematics, GRE, Statistics, AI, Physics, Finance, History.

## Stack
- Astro (static site) + Tailwind CSS v4 (via `@tailwindcss/vite`)
- Fonts: Plus Jakarta Sans (headings), Inter (body) — self-hosted via @fontsource
- Sitemap via `@astrojs/sitemap`; deploy target: Vercel

## Commands
- `npm run dev` — dev server on port 4321
- `npm run build` — must pass before every commit
- `npm run preview` — serve the built site

## Structure
- `src/data/site.js` — business details (name, Instagram, email, founder). Edit here, not in pages.
- `src/data/subjects.js` — the subject list; each gets `/subjects/<slug>`
- `src/data/quizzes.js` — practice questions per subject (`answer` is a 0-based index)
- `src/data/lessons.js` — loads every Markdown file in `src/lessons/`
- `src/lessons/*.md` — lessons; frontmatter: `title`, `subject` (a subject slug), `summary`, `minutes`, `order`, optional `reel` (Instagram URL)
- `src/courses/<course-slug>/course.json` — a course: title, subtitle, subject (subject slug), level, order, status ("Available"/"Coming soon"), description, outcomes, modules (each lists lesson slugs in order)
- `src/courses/<course-slug>/lessons/<lesson-slug>.md` — course lessons; frontmatter: `title`, `summary`, `minutes`, optional `video` (YouTube Shorts or Instagram Reel link, shown beside the lesson)
- `src/data/courses.js` — loads all courses; pages live in `src/pages/courses/`
- `src/plugins/lesson-boxes.mjs` — lesson boxes. In lessons use `:::definition[Label]`, `:::example[Label]`, `:::tip`, `:::mistake`, `:::try`, `:::takeaways`, `:::formula`, each closed with `:::`. Answers go in `<details><summary>Show answers</summary> … </details>` with blank lines inside.
- Maths: `$x^2$` inline and `$$ … $$` for display (KaTeX)
- `src/components/` — Header, Footer, Logo, Icon, cards, CTA, PageHeader, CourseCard, VideoEmbed
- `src/layouts/BaseLayout.astro` — SEO meta, Open Graph, header/footer
- `src/styles/global.css` — Tailwind theme (brand colours) and `.lesson` typography

## Brand
- Colours: ink `#121216`, cream `#faf7f2`, sand `#f1ebe1`, amber `#f2a516`, amber-deep `#c77d00`
- Tone: clear, short, friendly but professional. No filler.
- Use Tailwind theme names (`bg-ink`, `text-amber-deep`, `bg-cream`) instead of raw hex values.
- Keep pages responsive (check mobile at ~390px wide).

## Rules
- Lesson content must be factually correct; verify any numbers.
- Never invent testimonials, reviews, student counts or statistics about the business.
- Commits: short imperative messages. Do not add Claude co-author or attribution lines.
