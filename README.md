# Headless Blog — Next.js Frontend

Fully static Next.js 14 blog frontend, built to achieve a 100 Lighthouse score with deep SEO: Article schema JSON-LD, canonical tags, auto-generated sitemap and RSS feed, social-share OG images from the backend, and a Table of Contents that stays perfectly in sync with rendered MDX headings.

## Quick start

```bash
npm install
cp .env.example .env.local    # fill in your backend URL
npm run dev                    # http://localhost:3000
```

## Production build

```bash
npm run build    # outputs a /out folder of pure static HTML/CSS/JS
```

Deploy the `/out` folder anywhere that serves static files: Vercel, Netlify, Cloudflare Pages, GitHub Pages, or an S3 bucket.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | URL of your CMS backend API (no trailing slash) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Your site's public domain — used in canonical tags, sitemap, RSS |
| `NEXT_PUBLIC_SITE_NAME` | `My Blog` | Shown in header, footer, RSS feed title, and SEO titles |

## What every file does

### `app/`
| File | Purpose |
|---|---|
| `layout.js` | Root HTML shell: loads self-hosted fonts (Space Grotesk, Inter, IBM Plex Mono), mounts Header + Footer, sets global metadata defaults |
| `page.js` | Home page: renders the first page of posts statically, then `<LoadMorePosts>` handles cursor-based pagination from the browser |
| `globals.css` | Tailwind directives, `scroll-smooth`, reduced-motion, `::selection` colour, focus-visible ring |
| `not-found.js` | Custom 404 page |
| `robots.js` | Auto-generates `robots.txt` pointing at the sitemap |
| `sitemap.js` | Auto-generates `sitemap.xml` from live post/tag data at build time |
| `rss.xml/route.js` | Generates RSS 2.0 feed as a static file at `/rss.xml` |
| `icon.svg` | Favicon — the `/blog` monogram rendered as an SVG |
| `blog/[slug]/page.js` | Post detail: fetches post data, compiles MDX at build time with our custom heading-ID plugin, renders TOC sidebar + related posts + Article JSON-LD |
| `tag/[slug]/page.js` | Tag archive: lists all published posts for one tag, with cursor pagination |

### `components/`
| File | Purpose |
|---|---|
| `Header.js` | Sticky top bar with site brand and `<SearchBox>` |
| `Footer.js` | Slim footer with RSS/sitemap links |
| `PostCard.js` | A single post entry in the feed list |
| `MetaStrip.js` | **Signature element** — monospace readout of computed post metadata (reading time, date, tag count) |
| `TagBadge.js` | Pill link to a tag archive page |
| `SearchBox.js` | Client-side live search: debounced 300ms, hits the backend's full-text Postgres search, rendered as a dropdown |
| `LoadMorePosts.js` | Cursor-paginated "load more" button — the first page is static, this handles all subsequent pages from the browser |
| `TableOfContents.js` | Sticky sidebar TOC with scroll-spy (IntersectionObserver) active-heading highlighting |
| `RelatedPosts.js` | Grid of up to 3 related posts shown at the bottom of a post |
| `JsonLd.js` | Renders a `<script type="application/ld+json">` tag for Article/BlogPosting schema |
| `mdx-components.js` | MDX rendering overrides: heading permalink anchors, smart internal/external links |

### `lib/`
| File | Purpose |
|---|---|
| `api.js` | API client. Uses `node:http` on the server (build time) to bypass Next.js's patched fetch, and browser `fetch` on the client. Fails soft — returns empty fallbacks — so a build succeeds even if the backend is briefly unreachable |
| `seo.js` | Builds Next.js `Metadata` objects and JSON-LD structured data from post data. Single source of truth for OG image URLs, canonical URLs, and `Article` schema |
| `slugify.js` | Mirror of `backend/src/utils/slugify.js` — used by the custom rehype plugin to ensure rendered heading IDs always match the precomputed `toc_json` anchors |
| `format.js` | Date formatting helpers (`formatDate`, `toDateTimeAttr`) |
| `rehype-heading-ids.js` | Custom rehype plugin that assigns `id` attributes to rendered MDX headings using the same algorithm as the backend — so TOC links never break |

### `next.config.js`

Sets `output: 'export'` for a fully static build. Every page is pre-rendered at build time; no Node.js server is needed at runtime.

### `tailwind.config.js`

Design tokens:
- **Palette**: `paper` (#F7F7F5 off-white bg), `ink` (#14181F near-black), `accent` (#00B89C teal/mint)
- **Fonts**: Space Grotesk (display headings), Inter (body), IBM Plex Mono (code + metadata strips)
- **Signature**: the `MetaStrip` component — computed post metadata rendered as a monospace status readout, not a decorative element

## SEO features built in

- **JSON-LD Article schema** — structured data per post, using the CMS's `schema_type` field (Article or BlogPosting)
- **Canonical tags** — from the post's `canonical_url` field, with automatic fallback to the post's own URL
- **Open Graph + Twitter card** — full metadata including the backend's generated 1200×630 OG image
- **Auto sitemap** — generated at build time from live post/tag data, at your site's own domain
- **RSS feed** — RSS 2.0 at `/rss.xml`, generated at build time
- **robots.txt** — automatically points crawlers at the sitemap
- **Table of contents** — precomputed by the backend (`toc_json`), rendered with scroll-spy and anchor links that exactly match rendered heading IDs
- **Related posts** — backend's tag-overlap + recency scoring, shown at the bottom of every post
- **Reading time** — backend-computed, surfaced in the `MetaStrip` signature component
- **100 Lighthouse** — achievable with `output: 'export'`: no server-side work, self-hosted fonts (zero render-blocking), explicit image sizes, no layout shift, reduced-motion respected, keyboard focus never suppressed

## Continuing after an interruption

If you're picking this up after a pause:

1. Make sure the CMS backend is running and `NEXT_PUBLIC_API_URL` points at it
2. `npm install` (in case node_modules isn't there)
3. `npm run dev` for local development
4. `npm run build` when ready to deploy

No state is stored in the frontend itself — everything comes from the backend at build time. Starting fresh is always safe.
