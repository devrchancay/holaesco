/**
 * Raster icons drawn from the brand mark in public/favicon.svg:
 *
 * - favicon.ico: for browsers and crawlers that ask for /favicon.ico.
 * - apple-touch-icon.png: home-screen icon. Full bleed, because iOS rounds the
 *   corners itself and paints transparent ones black.
 * - logo.png: logo for structured data, where SVG is not accepted.
 *
 * Run with `pnpm icons` after changing the mark. The files land in public/.
 */
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, '..', 'public');

const mark = readFileSync(join(publicDir, 'favicon.svg'), 'utf8');
// Same mark on a square background, without the rounded corners.
const fullBleedMark = mark.replace(' rx="22"', '');

if (fullBleedMark === mark) {
  throw new Error('favicon.svg no longer has the rx="22" corner radius this script removes');
}

/** Renders an SVG to a square PNG of the given size. */
function renderPng(svg, size) {
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}

/** Wraps one PNG in an ICO container (PNG-in-ICO, supported by every current browser). */
function wrapInIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(size, 6); // width
  header.writeUInt8(size, 7); // height
  header.writeUInt8(0, 8); // palette size
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14); // image size
  header.writeUInt32LE(header.length, 18); // image offset
  return Buffer.concat([header, png]);
}

const ICO_SIZE = 32;

const files = [
  { name: 'favicon.ico', data: wrapInIco(renderPng(mark, ICO_SIZE), ICO_SIZE) },
  { name: 'apple-touch-icon.png', data: renderPng(fullBleedMark, 180) },
  { name: 'logo.png', data: renderPng(fullBleedMark, 512) },
];

for (const file of files) {
  writeFileSync(join(publicDir, file.name), file.data);
  console.log(`${file.name}: ${file.data.length} bytes`);
}
