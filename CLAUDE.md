# ollietroward.com

Personal site of Ollie Troward: profile homepage plus writing, built with Astro and hosted on Firebase Hosting.

Read these before doing anything:
- `STYLE.md`: house style for all copy, commit messages and pull requests.
- `docs/rebuild-brief.md`: decisions and history from the Astro rebuild (finished December 2026). Background only; this file and `STYLE.md` win where they differ.

## Guardrails (non-negotiable)

- Personal GitHub account `ollie-troward` and its repos only. Never access, list, clone or reference any organisation repositories, even if `gh` or git credentials can see them.
- Never push to `main`. Work on a branch, open a pull request, and let Ollie review the Firebase preview and merge.
- Never commit secrets (Firebase service account keys, tokens, `.env` files). Deploy credentials live in GitHub Actions secrets only.
- This repo is public. Anything committed, including drafts, is publicly visible on GitHub even if not published on the site.
- Never name employers or clients on the site; use a category such as a major UK retailer or a dating app company (see `STYLE.md`). Never include client-confidential detail.

## Workflow

1. Branch from `main` (`feature/…`, `post/…`, `fix/…`).
2. Small, focused commits with UK spelling.
3. Run `npm run build` and `npm run check` before opening a pull request; both must pass with no warnings.
4. Open a pull request; GitHub Actions deploys a Firebase preview channel and comments the URL.
5. Ollie reviews the preview and merges; merge to `main` deploys live. Never deploy by any other route (no `firebase deploy` from a session); the merge is the deploy.

Content updates often arrive from Ollie's phone as short instructions. Turn them into a branch and a pull request with a clear description of what changed.

## Commands

- `npm install`
- `npm run dev`: local server at http://localhost:4321
- `npm run build`: static build to `dist/`
- `npm run preview`: serve `dist/` locally
- `npm run check`: type and content checks
- `npx firebase-tools@latest emulators:start --only hosting`: serve `dist/` with the real Firebase rules (clean URLs, 404, blog redirects). The Homebrew CLI 13.x fails on Node 22.

## Repo map

- `src/content/writing/`: posts, one Markdown file per post. The filename is the slug (`/writing/<slug>`); slugs must not match a category name. Schema in `src/content.config.ts`; set `draft: true` to keep a post out of the build, sitemap and RSS.
- `src/assets/writing/<slug>/`: images for each post, referenced relatively from the Markdown.
- `src/data/now.ts`: the homepage `now.txt` lines. Quick edits from Ollie's phone usually land here.
- `src/data/site.ts`: name, headline, description, social links and nav.
- `src/data/categories.ts`: categories with their emoji, colour, description and whether they get a homepage card.
- `src/pages/`: routes. `writing/[slug].astro` serves both category listings and posts; `og/[slug].png.ts` generates Open Graph images; `writing/rss.xml.ts` and `robots.txt.ts` are endpoints.
- `src/layouts/`: `Base.astro` (head, meta, JSON-LD, header, footer) and `Post.astro`.
- `src/components/`: homepage and listing pieces.
- `src/lib/`: post queries, JSON-LD builders and the Open Graph renderer.
- `src/styles/global.css`: design tokens from Terminal Revival and long-form `.prose` styles.
- `firebase.json`, `.firebaserc`: hosting targets `main` (ollietroward.com, serves `dist/`) and `blog` (blog.ollietroward.com, redirects only, placeholder in `firebase/blog-redirects/`).
- `.github/workflows/`: Firebase deploys. Pull requests run check and build, then deploy a preview of the main site and comment its URL. Merging to `main` deploys both targets live. The service account key is the `FIREBASE_SERVICE_ACCOUNT_OLLIETROWARD_58537` repo secret.
- `.nvmrc`: Node version for CI (Astro needs 22.23.4 or later).
- `design/terminal-revival/`: the design reference. `docs/rebuild-brief.md`: decisions and history of the rebuild.

## Adding a post

1. Branch `post/<slug>`.
2. Add `src/content/writing/<slug>.md` with `title`, `date`, `category`, `summary` and `draft` (see `STYLE.md`), plus images in `src/assets/writing/<slug>/`.
3. Build, check, open a pull request. The Open Graph image, sitemap entry and RSS item are generated automatically.

When editing the content of a published post, keep `date` as the original publish date and set `updated` to the date of the edit (ISO 8601). Both show on the post and in its structured data. Typo-only fixes do not need `updated`.

## Publishing a draft

Drafts live in `src/content/writing/` with `draft: true`. Current drafts:

- `technical-leadership.md`: The Craft of Technical Leadership.
- `how-radically-candor-am-i.md`: How Radically Candor am I. Its matrix images come from Kim Scott's book and must be replaced with Ollie's own drawings before it publishes.
- `why-do-we-pair-tech-talk.md`: Why Do We Pair. The talk recording is lost, so it needs rewriting as a written post before it publishes.
- `beatrix-in-ivalice-chronicles.md`: Beatrix in Ivalice Chronicles. Has `[TODO Ollie: …]` placeholders (FFIX history, toolkit name, sprite author, screenshots) to fill before it publishes.

To publish one:

1. Branch `post/<slug>`.
2. Make the edits Ollie asks for, following `STYLE.md` (no employer names, no colleague names, own or licensed images only, a one or two sentence `summary`).
3. Set `draft: false` and set `date` to the publish date. Drafts were never live, so they take their real publish date, not the old Hugo date.
4. Build and check, then open a pull request titled `Publish: <post title>` with what changed and what to check in the preview.
5. Ollie reviews the preview link the bot comments on the pull request and merges.

If a published post's slug matches an old blog URL, add it to the redirect regex for the `blog` target in `firebase.json` so `/posts/<slug>` lands on the new post.
