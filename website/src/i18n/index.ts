import { es } from './es';

export type Dictionary = typeof es;

const dictionaries = { es } satisfies Record<string, Dictionary>;

export type Locale = keyof typeof dictionaries;

export const DEFAULT_LOCALE: Locale = 'es';

/** Marks copy that is still a placeholder in the dictionary, e.g. "[PLAN MENSUAL]". */
export function isPlaceholder(text: string): boolean {
  return /\[[^\]]+\]/.test(text);
}

/** Dictionary for a locale, falling back to the default one. */
export function getDictionary(locale: string | undefined): Dictionary {
  if (locale && locale in dictionaries) {
    return dictionaries[locale as Locale];
  }
  return dictionaries[DEFAULT_LOCALE];
}
