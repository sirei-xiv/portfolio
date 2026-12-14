import { en } from "./en";
import { fr } from "./fr";
import type { Dictionary, Locale } from "./types";

export const DEFAULT_LOCALE: Locale = "fr";

export const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale, LocalizedList, LocalizedText } from "./types";
