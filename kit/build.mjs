/**
 * Builds the kit Esco delivers with a website, personalised with one client's
 * data: ready-made WhatsApp replies, instructions for an AI assistant, a month
 * of posts, a Google Maps guide and two printable QR codes.
 *
 * Usage: `pnpm build clients/<client>.json`
 *
 * Writes into `out/<client>/` the three files sent over WhatsApp:
 * - `kit.pdf` (when Chrome is installed; `kit.html` is always written),
 * - `<skill-name>.zip`, a skill that teaches Claude the business,
 * - `assistant-instructions.txt`, the same instructions for any other assistant.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { strToU8, zipSync } from 'fflate';
import { marked } from 'marked';
import Mustache from 'mustache';
import QRCode from 'qrcode';

const here = dirname(fileURLToPath(import.meta.url));
const templateDir = join(here, 'template');
const sectionsDir = join(templateDir, 'sections');
const assistantTemplatePath = join(templateDir, 'assistant', 'instructions.md');
/** Limit of the `name` field of a skill. */
const SKILL_NAME_MAX_LENGTH = 64;
const INSTRUCTIONS_FILE_NAME = 'assistant-instructions.txt';
// The kit uses the same vendored fonts as the Open Graph image of the site.
const fontsDir = join(here, '..', 'website', 'scripts', 'fonts');

const REQUIRED_TEXT_FIELDS = [
  'businessName',
  'businessType',
  'description',
  'location',
  'hours',
  'whatsappNumber',
  'websiteUrl',
  'paymentMethods',
  'delivery',
  'tone',
];

const FONTS = [
  { family: 'Bricolage Grotesque', weight: 700, file: 'BricolageGrotesque-Bold.ttf' },
  { family: 'Figtree', weight: 400, file: 'Figtree-Regular.ttf' },
  { family: 'Figtree', weight: 600, file: 'Figtree-SemiBold.ttf' },
];

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

/** Lists what is wrong with a client file; an empty list means it is usable. */
function findProblems(client) {
  const problems = [];
  for (const field of REQUIRED_TEXT_FIELDS) {
    if (typeof client[field] !== 'string' || client[field].trim() === '') {
      problems.push(`"${field}" is missing or empty`);
    }
  }
  if (typeof client.whatsappNumber === 'string' && !/^\d{8,15}$/.test(client.whatsappNumber)) {
    problems.push('"whatsappNumber" must be digits only, in international format');
  }
  if (!Array.isArray(client.products) || client.products.length === 0) {
    problems.push('"products" needs at least one product');
    return problems;
  }
  client.products.forEach((product, index) => {
    for (const field of ['name', 'price', 'description']) {
      if (typeof product[field] !== 'string' || product[field].trim() === '') {
        problems.push(`"products[${index}].${field}" is missing or empty`);
      }
    }
  });
  return problems;
}

/** "Panadería La Espiga" becomes "panaderia-la-espiga": lowercase ASCII words joined by hyphens. */
function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Skill name for a business: a slug that fits the length a skill name allows. */
function skillNameFor(businessName) {
  return `negocio-${slugify(businessName)}`.slice(0, SKILL_NAME_MAX_LENGTH).replace(/-+$/, '');
}

/** The client's data plus the values the templates need that derive from it. */
function buildView(client) {
  const { products } = client;
  // The calendar features three products; a shorter list repeats from the start.
  const featured = [0, 1, 2].map((index) => products[index % products.length]);
  return {
    ...client,
    featured1: featured[0],
    featured2: featured[1],
    featured3: featured[2],
    whatsappUrl: `https://wa.me/${client.whatsappNumber}`,
    skillName: skillNameFor(client.businessName),
  };
}

/** Renders one Markdown template with the client's data and returns its HTML and title. */
function renderSection(fileName, view) {
  const template = readFileSync(join(sectionsDir, fileName), 'utf8');
  const markdown = Mustache.render(template, view);
  const title = markdown.match(/^# (.+)$/m)?.[1] ?? fileName;
  return { title, html: marked.parse(markdown) };
}

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function fontFaces() {
  return FONTS.map((font) => {
    const data = readFileSync(join(fontsDir, font.file)).toString('base64');
    return `@font-face { font-family: '${font.family}'; font-weight: ${font.weight}; src: url(data:font/ttf;base64,${data}) format('truetype'); }`;
  }).join('\n');
}

async function qrCodesSection(view) {
  const options = { type: 'svg', margin: 1, color: { dark: '#4a1f45', light: '#ffffff' } };
  const [whatsappCode, websiteCode] = await Promise.all([
    QRCode.toString(view.whatsappUrl, options),
    QRCode.toString(view.websiteUrl, options),
  ]);
  const name = escapeHtml(view.businessName);
  return {
    title: 'Códigos para imprimir',
    html: `<h1>Códigos para imprimir</h1>
<p>Imprime esta hoja, recorta los códigos y pégalos en el mostrador, la puerta o las bolsas. Quien los escanee con la cámara del teléfono llega directo a ${name}.</p>
<div class="codes">
  <div class="code">${whatsappCode}<p class="code-title">Escríbenos por WhatsApp</p><p class="code-caption">${name}</p></div>
  <div class="code">${websiteCode}<p class="code-title">Mira nuestra página</p><p class="code-caption">${escapeHtml(view.websiteUrl)}</p></div>
</div>`,
  };
}

function coverHtml(view, sections) {
  const contents = sections.map((section) => `<li>${escapeHtml(section.title)}</li>`).join('');
  return `<section class="cover">
  <div>
    <p class="cover-title">Kit para ${escapeHtml(view.businessName)}</p>
    <p class="cover-lead">Textos listos para usar desde hoy, hechos con los datos de tu negocio.</p>
  </div>
  <ul class="cover-contents">${contents}</ul>
  <p class="cover-foot">Preparado por Esco · holaesco.com</p>
</section>`;
}

function documentHtml(view, sections) {
  const css = readFileSync(join(templateDir, 'kit.css'), 'utf8');
  const body = sections.map((section) => `<section class="section">${section.html}</section>`).join('\n');
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kit para ${escapeHtml(view.businessName)}</title>
<style>
${fontFaces()}
${css}
</style>
</head>
<body>
${coverHtml(view, sections)}
${body}
</body>
</html>
`;
}

/**
 * A skill is a folder with a SKILL.md whose front matter says when to use it.
 * The reference files are the kit's own replies and month of posts, as Markdown.
 */
function buildSkillZip(view, instructions) {
  const description = `Datos, tono y reglas de ${view.businessName} (${view.businessType}). Úsalo siempre que se pida contestar a un cliente, escribir una publicación, un aviso o una promoción, o responder una opinión de este negocio.`;
  const frontMatter = `---\nname: ${view.skillName}\ndescription: ${JSON.stringify(description)}\n---\n\n`;
  const references = `\n## Textos de referencia\n\n- \`references/whatsapp-replies.md\`: respuestas ya aprobadas para las preguntas más comunes. Úsalas como base antes de redactar una nueva.\n- \`references/content-calendar.md\`: un mes de publicaciones ya escritas, por si piden la de un día concreto.\n`;
  const reference = (fileName) => strToU8(Mustache.render(readFileSync(join(sectionsDir, fileName), 'utf8'), view));
  return zipSync({
    [view.skillName]: {
      'SKILL.md': strToU8(frontMatter + instructions + references),
      references: {
        'whatsapp-replies.md': reference('01-whatsapp-replies.md'),
        'content-calendar.md': reference('04-content-calendar.md'),
      },
    },
  });
}

/** Prints the HTML to PDF with a locally installed Chrome. Returns false when none is found. */
function printPdf(htmlPath, pdfPath) {
  const chrome = CHROME_CANDIDATES.find((candidate) => candidate && existsSync(candidate));
  if (!chrome) {
    return false;
  }
  execFileSync(
    chrome,
    ['--headless=new', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href],
    { stdio: 'ignore' },
  );
  return true;
}

async function main() {
  const clientPath = process.argv[2];
  if (!clientPath) {
    console.error('Usage: pnpm build clients/<client>.json');
    process.exit(1);
  }

  const client = JSON.parse(readFileSync(resolve(clientPath), 'utf8'));
  const problems = findProblems(client);
  if (problems.length > 0) {
    console.error(`${clientPath} cannot be used:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }

  // The client's own words go into the document as written.
  Mustache.escape = (text) => text;

  const view = buildView(client);
  const sections = readdirSync(sectionsDir)
    .filter((fileName) => fileName.endsWith('.md'))
    .sort()
    .map((fileName) => renderSection(fileName, view));
  sections.push(await qrCodesSection(view));

  const outDir = join(here, 'out', basename(clientPath, '.json'));
  mkdirSync(outDir, { recursive: true });
  const htmlPath = join(outDir, 'kit.html');
  const pdfPath = join(outDir, 'kit.pdf');
  writeFileSync(htmlPath, documentHtml(view, sections));
  console.log(`Wrote ${htmlPath}`);

  const instructions = Mustache.render(readFileSync(assistantTemplatePath, 'utf8'), view);
  const instructionsPath = join(outDir, INSTRUCTIONS_FILE_NAME);
  writeFileSync(instructionsPath, instructions);
  console.log(`Wrote ${instructionsPath}`);

  const skillPath = join(outDir, `${view.skillName}.zip`);
  writeFileSync(skillPath, buildSkillZip(view, instructions));
  console.log(`Wrote ${skillPath}`);

  if (printPdf(htmlPath, pdfPath)) {
    console.log(`Wrote ${pdfPath}`);
  } else {
    console.log('Chrome was not found, so no PDF was written. Set CHROME_PATH or print kit.html to PDF by hand.');
  }
}

await main();
