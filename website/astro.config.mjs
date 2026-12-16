// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Production origin. Drives canonical URLs, Open Graph, robots.txt and the sitemap.
const SITE_URL = 'https://holaesco.com';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // The site is rebuilt only when it changes, so the build date is the last change.
  // MDX lets a guide place a component, such as a form, in the middle of its text.
  integrations: [mdx(), sitemap({ lastmod: new Date() })],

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
