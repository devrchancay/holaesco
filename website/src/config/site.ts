/**
 * Business data that is not copy. Empty values are pending: social profiles
 * without a URL are not shown.
 */
export const siteConfig = {
  name: 'Esco',
  /** Brand colour, used for the browser UI (theme-color). */
  themeColor: '#4A1F45',
  /** International format, digits only, e.g. "593987654321". */
  whatsappNumber: '593968671169',
  /**
   * Esco sells to Spanish speakers in any country, so the site names no
   * country and no area served. Prices are published in one currency.
   */
  market: {
    /** ISO 3166-1 alpha-2 of the country the business operates from. */
    baseCountryCode: 'EC',
    /** ISO 4217 currency of every published price. */
    currency: 'USD',
    /** Open Graph locale. `es_LA` is its code for Spanish outside Spain. */
    openGraphLocale: 'es_LA',
  },
  /** Lowest price of the lead offer (a simple website), in `market.currency`. */
  startingPrice: 120,
  social: {
    instagram: '',
    facebook: 'https://www.facebook.com/holaesco/',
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
