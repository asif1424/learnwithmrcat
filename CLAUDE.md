# LearnWithMrCat — business website

Professional website for the LearnWithMrCat education brand (Instagram @learnwith_mrcat).
Mascot: a black cat ("Mr Cat"). Subjects: Mathematics, Statistics & Probability, Machine Learning, Deep Learning, Quantitative Finance, GRE Quant, GRE Verbal.

## Stack
- Astro (static pages + Vercel adapter for the admin routes) + Tailwind CSS v4 (via `@tailwindcss/vite`)
- Content admin: Keystatic at `/keystatic` (config: `keystatic.config.ts`). Local mode in dev (saves files), GitHub mode in production (commits to the repo)
- Fonts: Plus Jakarta Sans (headings), Inter (body and UI), Source Serif 4 (lesson text) — self-hosted via @fontsource
- Sitemap via `@astrojs/sitemap`; deploy target: Vercel

## Commands
- `npm run dev` — dev server on port 4321
- `npm run build` — must pass before every commit
- `npm run preview` — serve the built site

## Structure
- `src/data/site.js` — business details (name, Instagram, email, founder). Edit here, not in pages.
- `src/data/subjects.js` — the subject list; each gets `/subjects/<slug>`
- `src/content/courses/<slug>.yaml` — courses (edited in the admin): title, subtitle, subject, level, status (published/draft), order, summary, outcomes, modules (each: title + ordered list of lesson slugs). Page: `/subjects/<subject>/<slug>`
- `src/content/lessons/<slug>.yaml` — lessons (edited in the admin): title, subject, status, summary, minutes, video (YouTube/Instagram/Bunny link or `/videos/x.mp4`), videoFile, videoPoster, videoTranscript, figures (image/caption/alt), body (Markdown), practice (question, options, answer = 1-based option number, explanation). Page: `/lessons/<slug>`
- `src/data/courses.js`, `src/data/lessons.js` — load the YAML; a lesson belongs to a course when a course module lists it. Drafts are hidden.
- `src/lib/markdown.js` — renders lesson bodies: GFM tables, KaTeX maths with **double** dollars (`$$x^2$$` inline, `$$` lines for display; a single `$` is plain text), lesson boxes via `src/plugins/lesson-boxes.mjs` (`:::definition[Label]`, `:::example[Label]`, `:::formula`, `:::tip`, `:::mistake`, `:::try`, `:::takeaways`, closed with `:::`), `<details>` answers, and `{{figure:N}}` image placement
- `src/lib/video.js` — turns video links into embeddable players
- `src/data/quizzes.js` — subject-level practice page questions (`answer` is a 0-based index)
- Images uploaded in the admin go to `public/images/lessons/`; uploaded videos to `public/videos/` (keep files small; large libraries should move to Bunny Stream)
- `src/components/ReaderControls.astro` — lesson reader theme (Light/Sepia/Dark) and text size, saved in localStorage; colours are the `--r-*` tokens in `global.css`
- `src/components/` — Header, Footer, Logo, Icon, cards, CTA, PageHeader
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
