# Esco website

Marketing site for Esco, built with Astro. Static output, HTML and CSS only: the
pages ship no JavaScript, except the guide that holds the request builder.

## Commands

| Command        | Action                                   |
| :------------- | :--------------------------------------- |
| `pnpm dev`     | Start the dev server at `localhost:4321` |
| `pnpm build`   | Build the production site into `dist/`   |
| `pnpm preview` | Serve the production build locally       |
| `pnpm check`   | Type-check `.astro` and `.ts` files      |
| `pnpm og`      | Redraw the Open Graph image              |
| `pnpm icons`   | Redraw the raster icons from the favicon |

## Where things live

- `astro.config.mjs`: site URL, i18n, fonts, image defaults, CSP, sitemap.
- `src/config/site.ts`: business data (WhatsApp number, social profiles, the
  country the business sells in and the starting price).
- `src/i18n/es.ts`: all copy. Keys are English, values are Spanish.
- `src/layouts/BaseLayout.astro`: `<head>`, SEO tags and JSON-LD.
- `src/components/`: one component per page section.
- `src/pages/robots.txt.ts`: `robots.txt`, generated from the site URL.
- `src/pages/llms.txt.ts`: `llms.txt`, a plain-text summary for AI assistants built
  from the dictionary, the business data and the guides.
- Sitemap: generated on build as `sitemap.xml` (the one `robots.txt` names) and as
  `sitemap-index.xml` plus `sitemap-0.xml`, kept because Search Console has the index.

## Guides

Guides for small-business owners live in `src/content/guides/` as Markdown and are
published under `/guias/`. The file name is the URL slug, so it is written in Spanish.
Front matter: `title`, `description` (meta description and list summary), `publishedAt`
and an optional `updatedAt`. Adding a file adds the page, the entry in the lists (home
and `/guias/`) and the sitemap entry. A guide must only promise what the site promises.

A guide that needs a component is written as `.mdx` and imports it. The only one so far
is `PromptBuilder.astro`, a form that builds a request for an AI assistant in the
browser; it is the only script the site ships. Styles of a component used from MDX go
in a stylesheet imported by `src/pages/guias/[slug].astro` (see
`src/styles/prompt-builder.css`): Astro leaves styles that arrive through content out
of the page's Content Security Policy hashes, and the browser refuses them.

## Deploy (Cloudflare Workers static assets)

The site is static: `wrangler.toml` tells Cloudflare to serve `dist/` as static
assets, with `404.html` for unknown paths. Two ways to publish:

- Git integration (Workers Builds): in the Cloudflare dashboard set root
  directory `website`, build command `pnpm build` and deploy command
  `npx wrangler deploy`. The project name must match `name` in `wrangler.toml`.
  Node comes from `.node-version`, pnpm from `packageManager` in `package.json`.
- From this machine: `pnpm run deploy` builds and deploys with Wrangler (asks
  for a Cloudflare login the first time).

`public/_headers` sets long-lived caching for the hashed files under `/_astro/`
and the security headers, HSTS included.

## SEO

- Esco sells to Spanish speakers in any country: the page is `lang="es"`, names
  no country and declares no area served. `siteConfig.market` holds the country
  the business operates from (structured-data address only) and the currency of
  the prices, which the copy writes as `US$` because `$` means pesos in much of
  Latin America.
- `public/favicon.ico`, `apple-touch-icon.png` and `logo.png` are generated from
  `public/favicon.svg` with `pnpm icons`; commit them after changing the mark.
- Cloudflare Web Analytics injects its beacon at the edge. The CSP in
  `astro.config.mjs` allows that script and its reporting endpoint and nothing
  else.
- Redirecting `http://` to `https://` is a Cloudflare zone setting ("Always Use
  HTTPS"), not something this repository controls.

## Pending before launch

- Fill the social URLs in `src/config/site.ts`; profiles without a URL are not
  shown.
- Replace `[PILOTO 1]` and `[PILOTO 2]` in `src/i18n/es.ts`; the "Trabajos"
  section stays hidden until then.
