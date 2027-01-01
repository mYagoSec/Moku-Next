import { canonicalLang, LANG_ALL } from "#lib/core/lang.ts";

/**
 * Returns the Source variants visible for the selected language.
 * ALL is an aggregate, not a preferred-language fallback or display-name
 * deduplication key.
 */
export function filterSourcesForLanguage<T extends { lang: string }>(
  sources: readonly T[],
  selectedLang: string,
): T[] {
  const selected = canonicalLang(selectedLang);
  if (selected === LANG_ALL) return [...sources];
  return sources.filter((source) => canonicalLang(source.lang) === selected);
}
