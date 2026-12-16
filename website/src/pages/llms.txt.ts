import type { APIRoute } from 'astro';
import { getPhoneNumber, getWhatsappUrl, siteConfig } from '../config/site';
import { GUIDES_PATH, getGuides, getGuidePath } from '../guides';
import { DEFAULT_LOCALE, getDictionary, isPlaceholder } from '../i18n';

/**
 * llms.txt (https://llmstxt.org): a plain-text summary of the site for AI
 * assistants. Built from the same copy and data as the pages, so it never says
 * something the site does not.
 */
export const GET: APIRoute = async ({ site }) => {
  const t = getDictionary(DEFAULT_LOCALE);
  const guides = await getGuides();
  const toUrl = (path: string): string => new URL(path, site).href;

  const offerFacts = [t.webOffer.description, ...t.webOffer.features, t.webOffer.note];
  const services = t.services.items.map((service) => `${service.title}: ${service.description} ${service.price}.`);
  const questions = t.faq.items.filter((item) => !isPlaceholder(item.question) && !isPlaceholder(item.answer));

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${t.meta.description}`,
    '',
    `## ${t.webOffer.name}: ${t.webOffer.price}`,
    '',
    ...offerFacts.map((fact) => `- ${fact}`),
    '',
    `## ${t.services.title}`,
    '',
    t.services.lead,
    '',
    ...services.map((service) => `- ${service}`),
    '',
    '## Contacto',
    '',
    `- WhatsApp: ${getPhoneNumber() ?? ''} (${getWhatsappUrl()})`,
    `- Sitio: ${toUrl('/')}`,
    '',
    `## ${t.guides.title}`,
    '',
    t.guides.lead,
    '',
    `- [${t.guides.allGuides}](${toUrl(GUIDES_PATH)})`,
    ...guides.map((guide) => `- [${guide.data.title}](${toUrl(getGuidePath(guide))}): ${guide.data.description}`),
    '',
    `## ${t.faq.title}`,
    '',
    ...questions.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
