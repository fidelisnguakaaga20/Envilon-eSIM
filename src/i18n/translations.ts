import type { LanguageCode } from "../data";
import type { TranslationKey } from "./keys";

export const translations: Record<LanguageCode, Record<TranslationKey, string>> = {
  en: {
    searchDevice: "Search for a device",
    searching: "Searching...",
    noResultsTitle: "No results found",
    noResultsDesc: "No devices match",
    tryAdjusting: "Try adjusting your search terms",
    language: "Language",
    currency: "Currency",
  },

  fr: {
    searchDevice: "Rechercher un appareil",
    searching: "Recherche...",
    noResultsTitle: "Aucun résultat",
    noResultsDesc: "Aucun appareil ne correspond à",
    tryAdjusting: "Essayez d’autres termes",
    language: "Langue",
    currency: "Devise",
  },

  // ✅ Add others gradually. For now you can fall back to English.
  da: {} as any,
  es: {} as any,
  de: {} as any,
  ar: {} as any,
  "zh-CN": {} as any,
  "zh-TW": {} as any,
  it: {} as any,
  ja: {} as any,
  sv: {} as any,
  no: {} as any,
  ru: {} as any,
  nl: {} as any,
  ko: {} as any,
  yo: {} as any,
  ha: {} as any,
};
