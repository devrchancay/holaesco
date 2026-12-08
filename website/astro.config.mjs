// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production origin. Drives canonical URLs, Open Graph, robots.txt and the sitemap.
// Confirmed domain; not bought yet, so the site first goes live on *.workers.dev.
const SITE_URL = 'https://holaesco.com';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],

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

  // Every image gets a srcset and sizes by default.
  image: {
    layout: 'constrained',
  },

  // The page ships no JavaScript, so the policy can forbid scripts outright.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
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
