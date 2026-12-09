import type { Locale } from "./LanguageContext";

/**
 * Selects a localized value from a complete { id, en, zh } map,
 * avoiding repeated inline `locale === "zh" ? ... : locale === "en" ? ...` ternaries.
 */
export function pickLocale<T>(locale: Locale, map: Record<Locale, T>): T {
  return map[locale];
}
