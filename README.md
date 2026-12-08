# blog.nisanray.dev

Zero-cost bilingual (Bangla + English) static blog, built with [Astro](https://astro.build)
(free/open-source) and ready to deploy to Vercel's free plan at
**https://blog.nisanray.dev**.

- No paid services, no external fonts, no trackers/analytics.
- System fonts only, automatic light/dark mode.
- Routes: `/` (all posts, newest first, with language badge), `/bn/`, `/en/`,
  `/posts/<slug>/`, `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`.
- Draft posts (`draft: true`) are excluded from listings, post pages, RSS and sitemap.

## Add a post

Create a new Markdown file in `src/content/posts/`. The file name becomes the URL slug:

```text
src/content/posts/my-new-post.md   ->   https://blog.nisanray.dev/posts/my-new-post/
```

Use this exact frontmatter:

```markdown
---
title: "Post title"
description: "One or two sentences used in listings, meta tags and RSS."
date: 2026-12-09
lang: en
tags: ["technology"]
draft: false
---

Post body in Markdown goes here.
```

Frontmatter fields:

| Field         | Required | Notes                                            |
| ------------- | -------- | ------------------------------------------------ |
| `title`       | yes      | Post title.                                      |
| `description` | yes      | Summary for listings, meta/OG tags and RSS.      |
| `date`        | yes      | `YYYY-MM-DD`. Listings sort newest first.        |
| `lang`        | yes      | `bn` for Bangla, `en` for English.               |
| `tags`        | no       | List of strings, defaults to `[]`.               |
| `draft`       | no       | `true` hides the post everywhere. Default `false`. |

Bangla example:

```markdown
---
title: "পোস্টের শিরোনাম"
description: "পোস্টের সংক্ষিপ্ত বিবরণ।"
date: 2026-12-09
lang: bn
tags: ["প্রযুক্তি"]
draft: false
---

এখানে Markdown-এ মূল লেখা।
```

Two sample **draft** posts are included to prove the pipeline (they do not publish):
`src/content/posts/sample-bangla-technology.md` and
`src/content/posts/sample-english-technology.md`.

## Develop and build

```bash
npm install     # once
npm run dev     # local dev server
npm run build   # production build into dist/
npm run preview # preview the production build locally
```

## Deploy to Vercel (free plan)

Option A — Git (recommended, auto-deploys on every push):

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Vercel: **Add New → Project**, import the repository.
3. Framework preset: **Astro** (auto-detected). Build command `npm run build`,
   output directory `dist`. No environment variables needed.
4. Deploy. Then in the project: **Settings → Domains → Add** `blog.nisanray.dev`.

Option B — Vercel CLI, no Git:

```bash
npm install -g vercel
vercel          # first run links/creates the project
vercel --prod   # deploy to production
```

Then add the domain the same way: **Settings → Domains → Add** `blog.nisanray.dev`.

## DNS record at Name.com

The domain `nisanray.dev` DNS is managed at Name.com. Add exactly this record so
`blog.nisanray.dev` points to Vercel:

| Type  | Host / Name | Value / Answer        | TTL     |
| ----- | ----------- | --------------------- | ------- |
| CNAME | `blog`      | `cname.vercel-dns.com` | default |

In Name.com: **My Domains → nisanray.dev → Manage DNS Records → Add Record**,
choose type `CNAME`, host `blog`, answer `cname.vercel-dns.com`, save.
Do not change the existing records for the main site (`nisanray.dev`).

After DNS propagates, Vercel verifies the domain and issues the HTTPS
certificate automatically. The blog is then live at https://blog.nisanray.dev.

## Project structure

```text
astro.config.mjs            site URL + sitemap integration
public/
  robots.txt
  favicon.svg
src/
  content.config.ts         posts collection schema
  content/posts/*.md        blog posts (Markdown + frontmatter)
  layouts/BaseLayout.astro  page shell, meta/OG tags
  components/PostCard.astro listing item with language badge
  lib/posts.ts              published-post queries + date formatting
  pages/
    index.astro             home (all languages)
    bn/index.astro          Bangla listing
    en/index.astro          English listing
    posts/[...slug].astro   individual post pages
    rss.xml.ts              RSS feed
  styles/global.css
```
