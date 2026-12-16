# LearnWithMrCat

Official website of **LearnWithMrCat**: learn anything in 60 seconds.
Mathematics, GRE, statistics, AI, physics, finance and history, made clear, short and memorable.

Instagram: [@learnwith_mrcat](https://www.instagram.com/learnwith_mrcat/)

## Develop in GitHub Codespaces

1. Click **Code → Codespaces → Create codespace on main**.
2. Wait for setup to finish (installs packages, Claude Code and editor extensions).
3. Run:
   ```bash
   npm run dev
   ```
4. Open the forwarded port **4321** to see the site.

Optional: run `claude` in a second terminal to build with Claude Code.

## Common tasks

| Task | Where |
| --- | --- |
| Change business details (email, Instagram) | `src/data/site.js` |
| Add a lesson | new file in `src/lessons/` (copy an existing one) |
| Add quiz questions | `src/data/quizzes.js` |
| Add or rename a subject | `src/data/subjects.js` |
| Change brand colours | `src/styles/global.css` |

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serves the build locally
```

## Deploy

Import this repo on [Vercel](https://vercel.com). Every push to `main` redeploys automatically.
When you connect a custom domain, update `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Adding courses and lessons (no code)

Open the admin: `/keystatic` on your preview link (or on the live site once it is set up).

- **Lessons → Create:** title, subject, summary, video (paste a link or upload a small MP4), images, lesson content, practice questions. Set **Status → Published** to show it on the website.
- **Courses → Create / edit:** title, subject, level, description, "What you'll learn", and **Modules**. Inside each module, add lessons and drag them into order.
- Lesson content tips: `## Heading`, `**bold**`, `- list`, maths `$$x^2$$`, boxes `:::tip` … `:::` (also `definition`, `example`, `formula`, `mistake`, `try`, `takeaways`), images `{{figure:1}}`.
- In the codespace the admin saves files; then save to GitHub (`Commit and push`).
