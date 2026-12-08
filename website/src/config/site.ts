/**
 * Business data that is not copy. Empty values are pending: social profiles
 * without a URL are not shown.
 */
export const siteConfig = {
  name: 'Esco',
  /** Brand colour, used for the browser UI (theme-color). */
  themeColor: '#4A1F45',
  /** International format, digits only, e.g. "593987654321". */
  whatsappNumber: '593963245642',
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
    linkedin: '',
  },
} as const;

export type SocialNetwork = keyof typeof siteConfig.social;

/** In-page anchor used while a destination is not configured yet. */
export const CONTACT_ANCHOR = '#contacto';

/**
 * WhatsApp chat link with an optional prefilled opening message, or the contact
 * anchor while no number is configured.
 */
export function getWhatsappUrl(message?: string): string {
  if (!siteConfig.whatsappNumber) {
    return CONTACT_ANCHOR;
  }
  const url = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) {
    return url;
  }
  return `${url}?text=${encodeURIComponent(message)}`;
}

/** Profile URLs that are actually configured, for structured data. */
export function getSocialUrls(): string[] {
  return Object.values(siteConfig.social).filter((url) => url !== '');
}
