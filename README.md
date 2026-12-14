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
