// @ts-check
import { copyFileSync, readdirSync, readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Production origin. Drives canonical URLs, Open Graph, robots.txt and the sitemap.
const SITE_URL = 'https://holaesco.com';

const GUIDES_DIR = new URL('./src/content/guides/', import.meta.url);

/**
 * Date each guide last changed, by URL path, read from its front matter
 * (`updatedAt`, else `publishedAt`). The sitemap reports it as `lastmod`.
 */
function readGuideDates() {
  /** @type {Map<string, string>} */
  const dates = new Map();
  for (const file of readdirSync(GUIDES_DIR)) {
    const text = readFileSync(new URL(file, GUIDES_DIR), 'utf8');
    const date = text.match(/^updatedAt:\s*(\S+)/m) ?? text.match(/^publishedAt:\s*(\S+)/m);
    if (date) {
      dates.set(`/guias/${file.replace(/\.mdx?$/, '')}/`, new Date(date[1]).toISOString());
    }
  }
  return dates;
}

const guideDates = readGuideDates();

// The guides index changes whenever a guide does: it reports the newest date.
const newestGuideDate = [...guideDates.values()].sort().at(-1);
if (newestGuideDate) {
  guideDates.set('/guias/', newestGuideDate);
}

/**
 * Publishes the list of pages at the conventional `/sitemap.xml` too. The
 * sitemap integration writes `sitemap-index.xml` and `sitemap-0.xml`; the site
 * has one list, so `sitemap.xml` is a copy of it.
 *
 * @returns {import('astro').AstroIntegration}
 */
function sitemapAlias() {
  return {
    name: 'sitemap-alias',
    hooks: {
      'astro:build:done': ({ dir }) => {
        copyFileSync(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // MDX lets a guide place a component, such as a form, in the middle of its text.
  integrations: [
    mdx(),
    sitemap({
      // Only the guides and their index declare when they changed; a build date on
      // every page would tell search engines that pages changed when they did not.
      serialize(item) {
        const lastmod = guideDates.get(new URL(item.url).pathname);
        if (lastmod) {
          item.lastmod = lastmod;
        }
        return item;
      },
    }),
    // After the sitemap integration: it copies the file that one writes.
    sitemapAlias(),
  ],

  // Spanish only for now. Add a locale here and a dictionary in src/i18n to grow.
  i18n: {
    locales: ['es'],
    defaultLocale: 'es',
  },

  // Self-hosted, subsetted fonts with metric-matched fallbacks (no layout shift,
  // no request to a third-party font host).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-display',
      weights: [700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Figtree',
      cssVariable: '--font-body',
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  // Guides hold plain text to copy, not code: no highlighter, so no inline styles
  // that the CSP would block.
  markdown: {
    syntaxHighlight: false,
  },

  // Every image gets a srcset and sizes by default.
  image: {
    layout: 'constrained',
  },

  // Pages ship no JavaScript, with one exception: the request builder inside a
  // guide, whose script Astro hashes into the policy. The only third-party script
  // allowed is the Cloudflare Web Analytics beacon, which Cloudflare injects at
  // the edge and which reports to cloudflareinsights.com.
  security: {
    csp: {
      scriptDirective: {
        resources: ["'self'", 'https://static.cloudflareinsights.com'],
      },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloudflareinsights.com",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
      ],
    },
  },

  // One HTML document, CSS inlined: no render-blocking stylesheet request.
  build: {
    inlineStylesheets: 'always',
  },
});
