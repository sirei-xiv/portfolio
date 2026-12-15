import { en } from "./en";
import { fr } from "./fr";
import type { Dictionary, Locale, TechLabel } from "./types";

export const DEFAULT_LOCALE: Locale = "fr";

export const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function resolveTechLabel(label: TechLabel, locale: Locale): string {
  return typeof label === "string" ? label : label[locale];
}

export function getTechKey(label: TechLabel): string {
  return typeof label === "string" ? label : label.fr;
}

export type {
  Dictionary,
  Locale,
  LocalizedList,
  LocalizedText,
  TechLabel,
} from "./types";
