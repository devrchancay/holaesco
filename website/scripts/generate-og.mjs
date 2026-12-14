/**
 * Open Graph images, drawn in the site's own language: white page, plum
 * Bricolage headline, Figtree labels, mango only as small marks, and the "e"
 * of the logo as one oversized motif cropped by the right edge.
 *
 * Run with `pnpm og`. Fonts are vendored under scripts/fonts and every piece of
 * text is turned into outlines, so the PNG comes out the same on any machine
 * and never falls back to a system font.
 *
 * Adding a card: append to CARDS and re-run. The PNGs land in src/assets/, so
 * Astro serves them under a hashed name and a new card gets a new URL.
 */
import { Resvg } from '@resvg/resvg-js';
import opentype from 'opentype.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'src', 'assets');

/* ---------------------------------------------------------------- tokens */

/** Palette copied from the tokens in DESIGN.md. */
const C = {
  plum: '#4a1f45',
  mango: '#ffb347',
  ink: '#22101f',
  textSoft: '#46323f',
  textMuted: '#5f4a5c',
  line: '#ede3ec',
  tint: '#f6eef5',
  tintLine: '#dcc8d9',
  white: '#ffffff',
};

const W = 1200;
const H = 630;
/** Left margin of the text column. */
const X = 76;

const faces = {
  display: opentype.parse(readFileSync(join(here, 'fonts', 'BricolageGrotesque-Bold.ttf')).buffer),
  body: opentype.parse(readFileSync(join(here, 'fonts', 'Figtree-Regular.ttf')).buffer),
  bodyStrong: opentype.parse(readFileSync(join(here, 'fonts', 'Figtree-SemiBold.ttf')).buffer),
};

/* ------------------------------------------------------------------ type */

const round = (n) => Math.round(n * 100) / 100;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Advance width in px, with kerning and tracking (tracking in em, like CSS). */
function measure(kind, value, size, tracking = 0) {
  const font = faces[kind];
  let units = 0;
  let prev = null;
  for (const ch of value) {
    const glyph = font.charToGlyph(ch);
    if (prev) units += font.getKerningValue(prev, glyph);
    units += glyph.advanceWidth ?? 0;
    prev = glyph;
  }
  const chars = [...value].length;
  return (units * size) / font.unitsPerEm + tracking * size * Math.max(0, chars - 1);
}

function capHeight(kind, size) {
  const font = faces[kind];
  return ((font.tables.os2?.sCapHeight || font.unitsPerEm * 0.7) * size) / font.unitsPerEm;
}

/** Text as outlines, baseline at `y`. Returns a single <path>. */
function text(kind, x, y, value, { size, fill, tracking = 0 }) {
  const font = faces[kind];
  const scale = size / font.unitsPerEm;
  let cursor = x;
  let prev = null;
  const d = [];
  for (const ch of value) {
    const glyph = font.charToGlyph(ch);
    if (prev) cursor += font.getKerningValue(prev, glyph) * scale;
    // One subpath list per glyph, separated by a space: toPathData can end on a
    // number and start the next glyph with one, which would merge them.
    d.push(glyph.getPath(cursor, y, size).toPathData(2));
    cursor += (glyph.advanceWidth ?? 0) * scale + tracking * size;
    prev = glyph;
  }
  return `<path d="${d.join(' ')}" fill="${fill}"/>`;
}

/* ------------------------------------------------------------ primitives */

/** The Esco wordmark from src/assets/logo.svg, `height` px tall, top-left at (x, y). */
function logo({ x = X, y = 64, height = 40 } = {}) {
  const s = height / 100;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${C.plum}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 50 H60" stroke="${C.mango}" stroke-linecap="butt"/>
    <path d="M88 50 A38 38 0 1 0 79 74.4"/>
    <path d="M50 50 H88" stroke="${C.mango}"/>
    <path d="M180 27 C172 16 161 12 151 12 C135 12 126 21 126 31 C126 43 138 47 153 50 C169 53 182 58 182 70 C182 82 171 88 154 88 C141 88 130 83 123 73"/>
    <path d="M283 25.6 A38 38 0 1 0 283 74.4"/>
    <circle cx="351" cy="50" r="38"/>
  </g>`;
}

/** The "e" of the logo, enormous and cropped by the right edge. */
function ghostMark({ cx = 1000, cy = 318, scale = 6.6 } = {}) {
  // The mark's own box is 100×100 with the bowl centred at (50, 50).
  const tx = cx - 50 * scale;
  const ty = cy - 50 * scale;
  return `<g transform="translate(${round(tx)} ${round(ty)}) scale(${scale})" fill="none" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">
    <path d="M88 50A38 38 0 1 0 79 74.4" stroke="${C.tint}"/>
    <path d="M50 50H88" stroke="${C.mango}" stroke-opacity="0.28"/>
  </g>`;
}

/** Largest display size at which the widest line still fits `maxWidth`. */
function fitHeadline(lines, { maxWidth, max, min }) {
  const widest = Math.max(...lines.map((l) => measure('display', l.join(' '), max, -0.03)));
  return Math.max(min, Math.min(max, Math.floor((max * maxWidth) / widest)));
}

/**
 * Headline lines; each line is a list of runs, a run being [text] in plum or
 * [text, 'mark'] in plum over a mango bar, the way the logo crosses its "e".
 */
function headline(lines, { x = X, baseline, size, leading = 1.04 }) {
  const out = [];
  const tracking = -0.03;
  lines.forEach((runs, i) => {
    const y = baseline + i * size * leading;
    let cursor = x;
    runs.forEach(([value, style], j) => {
      if (j > 0) cursor += measure('display', ' ', size, tracking);
      const w = measure('display', value, size, tracking);
      if (style === 'mark') {
        const barH = size * 0.2;
        out.push(`<rect x="${round(cursor - 4)}" y="${round(y - barH + size * 0.06)}" width="${round(w + 8)}" height="${round(barH)}" fill="${C.mango}"/>`);
      }
      out.push(text('display', cursor, y, value, { size, fill: C.plum, tracking }));
      cursor += w;
    });
  });
  return out.join('\n  ');
}

/** Service labels separated by small mango dots. */
function metaRow(items, { x = X, y, size = 21 }) {
  const out = [];
  let cursor = x;
  const tracking = 0.08;
  items.forEach((item, i) => {
    if (i > 0) {
      cursor += 14;
      out.push(`<circle cx="${round(cursor)}" cy="${round(y - capHeight('bodyStrong', size) / 2)}" r="3.2" fill="${C.mango}"/>`);
      cursor += 16;
    }
    const label = item.toUpperCase();
    out.push(text('bodyStrong', cursor, y, label, { size, fill: C.textMuted, tracking }));
    cursor += measure('bodyStrong', label, size, tracking);
  });
  return out.join('\n  ');
}

/** App icon (the favicon) and two short lines beside it. */
function byline([first, second], { x = X, cy, size = 52 }) {
  const s = size / 100;
  const tx = x + size + 18;
  return [
    `<g transform="translate(${x} ${round(cy - size / 2)}) scale(${s})">
    <rect width="100" height="100" rx="22" fill="${C.plum}"/>
    <g transform="translate(18 18) scale(.64)" fill="none" stroke="${C.white}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><path d="M88 50A38 38 0 1 0 79 74.4"/><path d="M50 50H88" stroke="${C.mango}"/></g>
  </g>`,
    text('bodyStrong', tx, cy - 5, first, { size: 21, fill: C.ink }),
    text('body', tx, cy + 22, second, { size: 20, fill: C.textSoft }),
  ].join('\n  ');
}

/* ----------------------------------------------------------------- cards */

function card(spec) {
  const size = fitHeadline(spec.headline.map((l) => l.map(([v]) => v)), {
    maxWidth: 640,
    max: 96,
    min: 60,
  });
  const leading = 1.04;
  // Text block between the logo and the bottom margin, optically centred.
  const bandTop = 150;
  const bandBottom = 600;
  const headH = capHeight('display', size) + (spec.headline.length - 1) * size * leading;
  const blockH = headH + 64 + capHeight('bodyStrong', 21) + 46 + 52;
  let cursor = bandTop + (bandBottom - bandTop - blockH) * 0.5;

  const first = cursor + capHeight('display', size);
  const parts = [headline(spec.headline, { baseline: first, size, leading })];
  cursor += headH + 64 + capHeight('bodyStrong', 21);
  parts.push(metaRow(spec.meta, { y: cursor }));
  cursor += 46 + 26;
  parts.push(byline(spec.byline, { cy: cursor }));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.alt)}">
  <rect width="${W}" height="${H}" fill="${C.white}"/>
  ${ghostMark()}
  ${logo()}
  ${parts.join('\n  ')}
</svg>`;
}

/**
 * `alt` must match meta.ogImageAlt in src/i18n/es.ts, which is what the page
 * publishes as og:image:alt.
 */
const CARDS = [
  {
    name: 'og',
    alt: 'Esco: la página web de tu negocio, desde US$100. Webs, apps, sistemas e IA.',
    headline: [[['La página web']], [['de tu negocio,']], [['desde'], ['US$100.', 'mark']]],
    meta: ['Webs', 'Apps', 'Sistemas', 'IA'],
    byline: ['Precio por escrito', 'Empiezas por WhatsApp'],
  },
];

for (const spec of CARDS) {
  const svg = card(spec);
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
  const out = join(outDir, `${spec.name}.png`);
  writeFileSync(out, png);
  console.log(`${spec.name}.png  ${(png.length / 1024).toFixed(0)} KB`);
}
