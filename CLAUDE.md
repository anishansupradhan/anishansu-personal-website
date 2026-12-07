# CLAUDE.md: anishansu personal site

This repo is my personal site and blog. It is a static Astro site: posts are Markdown files, and GitHub Pages deploys the site on every push to `main`.

The design is in Figma. Treat the Figma file as the source of truth for layout, spacing, color and type. The original version was built in Framer. This repo replaces it so the site can live on GitHub Pages and posts can be written as Markdown.

---

## Figma

**File:** anishansu — personal site
**URL:** https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy
**fileKey:** `GWUriy7RAjT2v0bBUv4Pfy`

The Figma MCP server must be connected (`claude mcp add` or the Figma desktop app's MCP server). Everything is on the **Site** page.

### Node map

| What | Node ID | Link |
|---|---|---|
| Foundations (colors + type scale) | `2:26` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=2-26 |
| Components frame | `2:112` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=2-112 |
| Tag | `2:114` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=2-114 |
| Nav Link (set) | `2:122` | Default `2:116`, Current `2:119` |
| Navigation (set) | `2:141` | Desktop `2:123`, Phone `2:132` |
| Footer (set) | `2:148` | Desktop `2:142`, Phone `2:145` |
| Post Row (set) | `2:163` | Desktop `2:149`, Phone `2:156` |
| Terminal | `2:164` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=2-164 |
| Home: Desktop | `3:12` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-12 |
| Home: Phone | `3:128` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-128 |
| Blog: Desktop | `3:219` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-219 |
| Blog: Phone | `3:259` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-259 |
| Post: Desktop | `3:299` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-299 |
| Post: Phone | `3:334` | https://www.figma.com/design/GWUriy7RAjT2v0bBUv4Pfy/?node-id=3-334 |

Node IDs can change if frames are deleted and recreated. If one fails to resolve, call `get_metadata` on the Site page and match by layer name.

### How to use Figma when building

1. Before building or changing a component or page, call `get_design_context` on its node ID, then `get_screenshot` on the same node to compare visually.
2. Treat Figma output as a **reference**, not code to paste. Rewrite it as Astro components with the CSS variables below. Never hardcode a hex value that already exists as a token.
3. Build components first (Tag → Nav Link → Navigation → Footer → Post Row → Terminal), then compose pages.
4. After building a page, run `npm run dev`, screenshot it at 1200px and 390px, and compare against the matching Desktop and Phone frames. Fix spacing and type differences before moving on.
5. If the design and this file disagree, follow Figma and update this file.

---

## Design tokens

Copy these from the Figma variables (collection **Color**, mode **Light**) and text styles. Put them in `src/styles/tokens.css` as CSS custom properties.

### Colors

| Token | CSS var | Value | Use |
|---|---|---|---|
| paper | `--paper` | `#FAFAF8` | Page background |
| ink | `--ink` | `#18181B` | Headings, primary text |
| muted | `--muted` | `#71717A` | Body copy, meta, labels |
| line | `--line` | `#E6E6E2` | Hairline borders and dividers |
| accent | `--accent` | `#15A150` | Eyebrows, logo `~/`, current-link underline, link hover |
| code-bg | `--code-bg` | `#EFEFEB` | Inline code background |
| terminal/bg | `--term-bg` | `#141416` | Terminal window |
| terminal/text | `--term-text` | `#A1A1AA` | Terminal output lines |
| terminal/bright | `--term-bright` | `#F4F4F5` | Terminal commands |
| terminal/green | `--term-green` | `#4ADE80` | `$` prompt and cursor |
| terminal/border | `--term-border` | `#26262A` | Terminal title bar divider |

Article body text uses `#3F3F46` (slightly darker than `--muted` for long-form reading). Add it as `--article`.

**Dark mode** isn't in Figma. `tokens.css` redefines the same variables for dark (paper `#232326` (grey, not black), ink `#F4F4F5`, muted `#A1A1AA`, article `#D4D4D8`, line `#3A3A3F`, code-bg `#2E2E32`, accent lifted to `#4ADE80` for contrast). It follows the OS setting until the visitor uses the toggle in the nav (`ThemeToggle.astro`), which saves the choice in `localStorage` and sets `data-theme` on `<html>`. Components only use the variables, so they need nothing extra. Code blocks use Shiki's `github-light` / `github-dark` pair.

### Type

Fonts: **Geist** and **Geist Mono**, self-hosted through the `geist` npm package or `@fontsource`. Don't load them from a third-party CDN.

| Style | Font | Weight | Size | Line height | Tracking |
|---|---|---|---|---|---|
| Display (desktop / phone) | Geist | 600 | 56 / 38px | 1.05 | -0.04em |
| Post Heading (desktop / phone) | Geist | 600 | 44 / 32px | 1.1 | -0.035em |
| Heading 2 | Geist | 600 | 26px | 1.25 | -0.025em |
| Heading 3 | Geist | 600 | 19px | 1.35 | -0.015em |
| Post Title | Geist | 500 | 18px | 1.4 | -0.015em |
| Body | Geist | 400 | 17px | 1.65 | -0.005em |
| Article | Geist | 400 | 17px | 1.75 | -0.005em |
| Mono | Geist Mono | 400 | 13px | 1.6 | 0 |
| Label | Geist Mono | 500 | 12px | 1.4 | 0 |
| Terminal | Geist Mono | 400 | 14px | 1.75 | 0 |

The tablet breakpoint isn't drawn in Figma. Use Display 48px and Post Heading 40px there.

### Layout

- Breakpoints: desktop ≥ 1200px, tablet 810–1199px, phone < 810px.
- Content column: `max-width: 880px`, centered. Article column: `max-width: 680px`.
- Side padding: 40px desktop and tablet, 20px phone.
- Section rhythm (desktop → phone): intro `112/72px` top and `72/48px` bottom; writing section `24/16px` top and `120/80px` bottom.
- Borders are 1px `--line` hairlines. Radius: 4px on tags, 10px on the terminal, and the circular portrait next to the home headline. Nothing else is rounded.
- Nav is sticky, 64px tall, with a translucent paper background (`rgb(250 250 248 / 0.85)` + `backdrop-filter: blur(12px)`) and a bottom hairline.
- Text selection: white text on `--accent`.

---

## Stack and structure

- **Astro** (latest) with content collections. TypeScript strict mode.
- Plain CSS with custom properties. No Tailwind and no UI framework unless a task needs one.
- Only the interactive terminal ships client-side JS, as a small island. Everything else is static HTML.

```
src/
  content.config.ts     # posts collection schema (Astro 7 location)
  site.ts               # author, links, "now" lines
  content/
    posts/*.md          # one file per post
  components/
    Nav.astro  NavLink.astro  Footer.astro
    Tag.astro  PostRow.astro  PostList.astro
    Terminal.astro       # static shell + island script
  layouts/
    Base.astro          # html, head, meta, nav, footer
    Post.astro          # article layout
  pages/
    index.astro         # home
    blog/index.astro    # all posts
    blog/[slug].astro   # post page
    rss.xml.ts          # RSS feed
  styles/
    tokens.css  global.css  prose.css
scripts/
  new-post.mjs          # `npm run new "Title"`
.github/workflows/deploy.yml
```

### Post schema (`src/content.config.ts`)

```ts
title: string
date: date
tag: string            // single tag, shown as "#tag"
summary: string        // shown under the title in lists and on the post page
readTime?: string      // computed from word count if missing
draft: boolean = false // drafts show in `npm run dev` only, never in the build
```

The slug comes from the filename: `posts/first-month-with-rust.md` → `/blog/first-month-with-rust/`.

---

## Changes required

Work through these in order. Check each against the Figma frames before ticking it off.

### 1. Project setup
- [x] Scaffold Astro, add `tokens.css`, `global.css`, Geist fonts, and the `Base` layout.
- [x] Set `site` and `base` in `astro.config.mjs` for GitHub Pages. If the repo is `<user>.github.io`, `base` is `/`. Otherwise `base` is `/<repo-name>`, and every internal link must respect it.

### 2. Components (Figma `2:112`)
- [x] **Tag** (`2:114`): mono 12px label, 3px/8px padding, 1px line border, 4px radius.
- [x] **NavLink** (`2:122`): mono 13px muted. Current state is ink with a 2px accent underline 6px below the text. Use `aria-current="page"`.
- [x] **Nav** (`2:141`): logo `~/anishansu` (with `~/` in accent) on the left, `index` and `blog` on the right. Sticky.
- [x] **Footer** (`2:148`): `© {year} Anishansu Pradhan` and a build or version string. Horizontal on desktop, stacked on phone.
- [x] **PostRow** (`2:163`): date (`YYYY-MM-DD`, mono, 110px column), title + summary, tag on the right. Stacked on phone. The whole row is the link; on hover it shifts 4px right with a 0.2s ease.
- [x] **Terminal** (`2:164`): title bar with three dots and the centered title `zsh — ~/anishansu`, output lines, and a `$` prompt with a blinking 8×17px green cursor. Static first; step 7 makes it interactive.

### 3. Home page (Figma `3:12` / `3:128`)
- [x] Intro: green `$ whoami` eyebrow, Display headline (max about 620px wide on desktop), Body bio, Terminal.
- [x] Grid-paper background behind the intro: 32px grid of 1px lines in ink at 7% opacity, fading to paper toward the bottom (CSS gradient mask). It must not cover the content.
- [x] Writing section: `// recent writing` label with a `cd ./blog` link, then the 3 newest non-draft posts.

### 4. Blog index (Figma `3:219` / `3:259`)
- [x] Green `$ ls ./blog` eyebrow, Display "Writing", description, then every published post, newest first.

### 5. Post page (Figma `3:299` / `3:334`)
- [x] `cd ../blog` back link, meta row (date · read time · tag), Post Heading title, summary, divider, article body, prev/next links (`prev: …` / `next: …`, stacked on phone).
- [x] `prose.css` for Markdown output: h2/h3/p/ul/ol/a/blockquote/inline code/code blocks, using the type scale above. Inline code uses Geist Mono at 0.88em on `--code-bg`, with 0.12em/0.35em padding and 4px radius. (Figma can't show this background, so follow this spec.)
- [x] **Code blocks**: Shiki syntax highlighting with a theme that sits well on paper (e.g. `github-light`), 1px line border, 10px radius, horizontal scroll, and an optional filename label in mono.

### 6. Publishing workflow
- [x] `npm run new "Post title"` creates `src/content/posts/<slug>.md` with frontmatter filled in, today's date and `draft: true`.
- [x] Drafts are hidden in production builds.
- [x] RSS feed at `/rss.xml` with `@astrojs/rss`, linked in `<head>`.
- [x] `.github/workflows/deploy.yml` builds on push to `main` and deploys with `actions/deploy-pages`. Set Pages to "GitHub Actions" in the repo settings.
- [x] Per-page `<title>`, description, canonical URL and Open Graph tags. Posts use their title and summary.

### 7. Interactive terminal
- [x] Turn the Terminal into an island where visitors can click in and type. Commands:
  - `help`: lists commands
  - `whoami`: short bio
  - `now`: the "currently" lines
  - `ls` / `ls ./blog`: lists posts (from a JSON index generated at build time)
  - `cat <slug>` or `open <slug>`: goes to a post
  - `github`, `email`, `rss`: open those links
  - `clear`
  - Unknown commands print `command not found: <cmd>` and suggest `help`
- [x] Up and down arrows cycle through history. Tab completes commands and post slugs.
- [x] Keyboard accessible, with a visible focus ring. Without JS, the static output still shows.
- [x] Keep it small: no terminal library, aim for under 5 KB of gzipped JS.

### 8. Content migration
- [x] Recreate the three sample posts as Markdown (copy is in the Framer CMS and the Figma post frame):
  - `rewriting-my-dotfiles.md` (2026-11-18, tooling, 5 min)
  - `first-month-with-rust.md` (2026-10-30, rust, 7 min)
  - `ship-the-boring-version-first.md` (2026-10-02, web, 4 min)
- [ ] Replace placeholder links (github, email) with real ones. Ask me for them if they're not in this file. (GitHub done: `anishansu100`. Email still empty in `src/site.ts`.)

### 9. Optional: GitHub profile README
- [ ] Add a scheduled GitHub Action to the profile repo that reads `/rss.xml` and updates a "Latest posts" list in its README (Simon Willison style).

---

## Commands

```bash
npm install
npm run dev        # local preview at http://localhost:4321, drafts visible
npm run build      # production build to dist/, drafts excluded
npm run preview    # serve the production build
npm run new "Title"
```

## Conventions

- Writing voice is plain, first person, varied sentence length. Avoid em dashes in post copy.
- Use semantic HTML: `<nav>`, `<main>`, `<article>`, `<footer>`, and one `<h1>` per page.
- Aim for Lighthouse 100 on performance and accessibility, and keep color contrast at WCAG AA. `--muted` on `--paper` passes at body sizes; don't go lighter.
- Respect `prefers-reduced-motion`: no cursor blink and no row hover shift.
- Before opening a PR or pushing to `main`, run `npm run build` and check for broken links.
- Commit messages: imperative and short, e.g. `add rss feed`, `post: first month with rust`.
