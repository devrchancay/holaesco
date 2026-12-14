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
  /** Where the business sells. Drives the page language tag and structured data. */
  market: {
    /** ISO 3166-1 alpha-2. */
    countryCode: 'EC',
    countryName: 'Ecuador',
    /** ISO 4217. Ecuador uses the US dollar. */
    currency: 'USD',
  },
  /** Lowest price of the lead offer (a simple website), in `market.currency`. */
  startingPrice: 100,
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

/** Phone number in E.164 format for structured data, or undefined while not configured. */
export function getPhoneNumber(): string | undefined {
  if (!siteConfig.whatsappNumber) {
    return undefined;
  }
  return `+${siteConfig.whatsappNumber}`;
}

/** Profile URLs that are actually configured, for structured data. */
export function getSocialUrls(): string[] {
  return Object.values(siteConfig.social).filter((url) => url !== '');
}
