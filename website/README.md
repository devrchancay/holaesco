# Esco website

Marketing site for Esco, built with Astro. Static output, HTML and CSS only: the
pages ship no JavaScript.

## Commands

| Command        | Action                                   |
| :------------- | :--------------------------------------- |
| `pnpm dev`     | Start the dev server at `localhost:4321` |
| `pnpm build`   | Build the production site into `dist/`   |
| `pnpm preview` | Serve the production build locally       |
| `pnpm check`   | Type-check `.astro` and `.ts` files      |

## Where things live

- `astro.config.mjs`: site URL, i18n, fonts, image defaults, CSP, sitemap.
- `src/config/site.ts`: business data (WhatsApp number, social profiles).
- `src/i18n/es.ts`: all copy. Keys are English, values are Spanish.
- `src/layouts/BaseLayout.astro`: `<head>`, SEO tags and JSON-LD.
- `src/components/`: one component per page section.
- `src/pages/robots.txt.ts`: `robots.txt`, generated from the site URL.

## Deploy (Cloudflare Pages)

The site is static, so Pages only serves `dist/`. Two ways to publish:

- Git integration: connect the repository in the Cloudflare dashboard with root
  directory `website`, build command `pnpm build` and output directory `dist`.
  Node comes from `.node-version`, pnpm from `packageManager` in `package.json`.
- Direct upload: `pnpm run deploy` builds and uploads `dist/` with Wrangler
  (asks for a Cloudflare login the first time). The project name is in
  `wrangler.toml`.

`public/_headers` sets long-lived caching for the hashed files under `/_astro/`.

## Pending before launch

- Buy `holaesco.com` and attach it to the Pages project as a custom domain.
  `SITE_URL` in `astro.config.mjs` already points to it.
- Fill the social URLs in `src/config/site.ts`; profiles without a URL are not
  shown.
- Replace `[PILOTO 1]` and `[PILOTO 2]` in `src/i18n/es.ts`; the "Trabajos"
  section stays hidden until then.
