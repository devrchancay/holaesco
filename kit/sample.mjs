/**
 * Publishes the example kit on the website as a sample.
 *
 * Builds the kit for the fictional client in `clients/example.json`, copies the PDF to
 * the site's public folder and renders the pages the site shows as images.
 * Needs `pdftoppm` (poppler) and whatever `build.mjs` needs to print the PDF.
 *
 * Usage: pnpm sample
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kitDir = dirname(fileURLToPath(import.meta.url));
const websiteDir = join(kitDir, '..', 'website');
const pdfPath = join(kitDir, 'out', 'example', 'kit.pdf');

/** Pages of the example kit shown on the site, by 1-based page number. */
const SAMPLE_PAGES = [
  { page: 2, name: 'kit-sample-replies' },
  { page: 7, name: 'kit-sample-posts' },
];
const RESOLUTION_DPI = 110;

execFileSync('node', [join(kitDir, 'build.mjs'), join(kitDir, 'clients', 'example.json')], { stdio: 'inherit' });
if (!existsSync(pdfPath)) {
  console.error('The example kit has no PDF, so there is nothing to publish.');
  process.exit(1);
}

copyFileSync(pdfPath, join(websiteDir, 'public', 'kit-ejemplo.pdf'));

const workDir = mkdtempSync(join(tmpdir(), 'kit-sample-'));
for (const { page, name } of SAMPLE_PAGES) {
  const prefix = join(workDir, name);
  execFileSync('pdftoppm', [
    '-f', String(page), '-l', String(page),
    '-r', String(RESOLUTION_DPI),
    '-png', '-singlefile',
    pdfPath, prefix,
  ]);
  renameSync(`${prefix}.png`, join(websiteDir, 'src', 'assets', 'images', `${name}.png`));
}
rmSync(workDir, { recursive: true });

console.log(`Published the example kit and ${SAMPLE_PAGES.length} page images to the website.`);
