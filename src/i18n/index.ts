import type { LanguageCode } from "../data";
import { en } from "./en";
import { fr } from "./fr"

// add more as you translate them (ar, es, de, etc)
export const dict: Record<LanguageCode, any> = {
  en,
  fr,

  // fallbacks for now (point all to en until you translate)
  da: en,
  es: en,
  de: en,
  ar: en,
  "zh-CN": en,
  "zh-TW": en,
  it: en,
  ja: en,
  sv: en,
  no: en,
  ru: en,
  nl: en,
  ko: en,
  yo: en,
  ha: en,
};
