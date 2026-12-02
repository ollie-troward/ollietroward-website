# Rebuild brief: ollietroward.com

Decisions agreed with Ollie on 1 December 2026. Follow `CLAUDE.md` and `STYLE.md` throughout.

## Goal

One fresh site at ollietroward.com that positions Ollie as a senior engineering leader while keeping his engineering roots visible.

Headline: **Hi, I'm Ollie. I still read the code.** Changed from the original Senior engineering leader headline on 2 December 2026: Ollie wants the tone friendly and a little playful, not self-important.

Homepage feedback, 2 December 2026:
- Rounded photo (`src/assets/ollie-troward.png`, from `me2024.png`) beside the headline.
- `now.txt` stays general; specific hobbies (Seifer, Pokémon and so on) belong in posts, not the homepage. Avoid pitching the day job too low-level.
- Category emojis are welcome in the writing section (`src/data/categories.ts`).

Employers, 2 December 2026: Ollie asked for every employer name to come off the site, because employers are sensitive about it. Use categories instead (see `STYLE.md`). This replaced the earlier rule of naming employers as on LinkedIn, and removed `worksFor` from the `Person` structured data.

Naming, 2 December 2026: Ollie asked to drop Oliver Troward entirely, including `alternateName` and the mention on `/about`.

## Decisions

| Area | Decision |
|---|---|
| Sites | Merge. Profile homepage at `/`, writing at `/writing`. blog.ollietroward.com becomes redirect-only. |
| Repo | Reuse `ollie-troward/ollietroward-website`. Default branch is `main`. Build on `rebuild/astro`. |
| Stack | Astro, static output, TypeScript strict, typed content collections. Replaces Hugo 0.62 + hello-friend and the Bootstrap profile page. |
| Design | Terminal Revival: dark, monospace, a `now.txt` panel on the homepage, writing listed like `git log`. Reference in `design/terminal-revival/`. |
| Hosting | Firebase Hosting, Spark plan, project `ollietroward-58537`. |
| Deploys | GitHub Actions: pull request → preview channel URL; merge to `main` → live. |
| Naming | Ollie Troward everywhere; Oliver Troward is not used (see `STYLE.md`). |

## Current repo state

- `website/`: old profile page (Bootstrap 3, jQuery). Source for profile copy, links and images (`me2024.png`). Deploys to the default hosting site.
- `blog/`: Hugo site, theme as a git submodule (`.gitmodules`). Posts in `blog/content/posts/`, images in `blog/static/img/`. Deploys to hosting site `blog-ollietroward`.
- `blog/public/`: committed Hugo build output. Do not migrate from it; use `content/` and `static/`.
- Both old Firebase configs rewrite every path to `/index.html`, so missing pages serve the homepage. The new site must return a real 404.
- Stale branches `WIP-Radical-Candor` and `dj-mode` exist. Do not delete them; Ollie will once the rebuild merges.

`website/`, `blog/` and `.gitmodules` were removed in the final commit of the rebuild pull request. The old sources remain in git history before that commit.

## Content model

Collection `writing` in `src/content/writing/`:

```ts
{
  title: string;
  date: Date;
  updated?: Date;
  category: 'leadership' | 'practice' | 'modding' | 'wellbeing' | 'notes';
  summary: string;        // one or two sentences
  tags?: string[];
  cover?: image();        // optional
  draft: boolean;         // drafts excluded from build, sitemap and RSS
}
```

Slugs keep their old Hugo names so redirects map one to one.

## Migration map

| Source | Date | Category | Status |
|---|---|---|---|
| `why-do-we-pair-tech-talk.md` | 2020-02-01 | practice | draft (video lost; old URL redirects to `/writing`) |
| `how-i-became-a-lead-engineer.md` | 2020-01-28 | leadership | published |
| `mental-health-and-fitness.md` | 2019-12-27 | wellbeing | published |
| `hello-blog.md` | 2019-12-21 | notes | published |
| `technical-leadership.md` (The Craft of Technical Leadership) | 2020-01-15 | leadership | draft |
| `how-radically-candor-am-i.md`, from commit `82a994c` on `WIP-Radical-Candor` (`git show 82a994c:blog/content/posts/how-radically-candor-am-i.md`) plus its images | 2020-02-28 | leadership | draft |

Migration rules:
- Convert TOML front matter to the schema above; write a `summary` from each post's description or opening.
- Copy only the images each post uses into `src/assets/writing/<slug>/`.
- Fix copy to UK spelling but do not rewrite the posts; content refreshes come later as separate pull requests.
- Ollie's review, 2 December 2026: leave typos and grammar in the old posts as they are. Barry and Sophie in How I Became a Lead Engineer are made-up names, and the hackathon photo is fine to keep.
- The Radical Candor images (`radical-candor-matrix.png`, `challenge-rapport.png`, `praise-ruinous-empathy.png`, `criticism_obnoxiousaggression.png`) appear to come from Kim Scott's book. Migrate them for the draft only and flag them in the pull request; they must be redrawn before that post is published.

## Pages

- `/`: profile. Headline, short positioning, `now.txt` panel, recent writing in `git log` style, links to LinkedIn and GitHub.
- `/writing`: all published posts, newest first, `git log` style.
- `/writing/<category>`: filtered lists.
- `/writing/<slug>`: post.
- `/about`: fuller bio.
- `404`: on-theme, links home and to `/writing`.

Planned posts (not part of this rebuild): Beatrix in Ivalice Chronicles write-up (modding), Seifer devlog #1 (modding), pod structures across a portfolio (leadership, generic about the client).

## Design requirements

- All content is real HTML text, readable with JavaScript off. The terminal look is CSS, not canvas or images of text.
- Accessible contrast in the dark theme; visible focus states; respects `prefers-reduced-motion`.
- Self-host fonts; no third-party scripts or trackers.
- Show Ollie the plan, then match the design reference before building the remaining pages.

## SEO and AI search

- Canonical URL on every page; `site` set to `https://ollietroward.com`.
- `@astrojs/sitemap`, RSS feed at `/writing/rss.xml`, `robots.txt`.
- Unique title and meta description per page; Open Graph and Twitter card tags; generated Open Graph image per post.
- JSON-LD: `Person` on `/` and `/about` (`name`: Ollie Troward, `jobTitle`, no `worksFor`, `sameAs`: LinkedIn `https://www.linkedin.com/in/ollie-troward` GitHub `https://github.com/ollie-troward` and Linktree `https://linktr.ee/troward`); `BlogPosting` on each post with author linked to the Person.
- No `llms.txt` or other special AI files needed; Google does not use them.

## Firebase

`firebase.json` with two hosting targets (set up with `firebase target:apply`):

- `main` (default site, ollietroward.com): `public: dist`, `cleanUrls: true`, `trailingSlash` consistent with Astro config, long cache headers on hashed assets, no catch-all rewrite.
- `blog` (site `blog-ollietroward`, blog.ollietroward.com): no content; redirects only.
  - `/posts/:slug` → `https://ollietroward.com/writing/:slug` (301)
  - `/posts` and everything else → `https://ollietroward.com/writing` (301)

GitHub Actions are generated by Ollie running `firebase init hosting:github`. Do not create service account keys or commit credentials.

## Build order

1. Read the repo and `design/terminal-revival/`; present a plan and wait for approval.
2. Scaffold Astro at the repo root; config, TypeScript, content collection.
3. Layout and design system from the reference; homepage first, for Ollie's review.
4. Remaining pages.
5. Migrate posts and images.
6. SEO, structured data, sitemap, RSS, 404.
7. `firebase.json`, targets and redirects.
8. Update `CLAUDE.md` commands and repo map.
9. Remove `website/`, `blog/` and `.gitmodules`.
10. Open the pull request into `main` with a checklist of what to verify in the preview.

## Done when

- `npm run build` and `npm run check` pass with no warnings.
- Lighthouse 95+ on performance, accessibility, best practices and SEO for `/` and one post.
- Every old blog URL has a working redirect.
- Drafts are absent from the build, sitemap and RSS.
- Ollie has approved the preview.
