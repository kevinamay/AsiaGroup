import type { Locale } from "./LanguageContext";

export function pickLocale<T>(locale: Locale, map: Record<Locale, T>): T {
  return map[locale];
}
