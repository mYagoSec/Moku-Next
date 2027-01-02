import { canonicalLang, sameLang, LANG_ALL } from "#lib/core/lang.ts";

/** A catalogue variant with a language identity. */
export interface ExtensionLanguageVariant {
  lang: string;
}

/**
 * Choose the concrete extension/package represented by a grouped catalogue row.
 *
 * An explicit user language filter takes priority over the legacy preferred
 * language. The saved preference is only used while the filter is All.
 */
export function choosePrimaryExtensionVariant<T extends ExtensionLanguageVariant>(
  variants: readonly T[],
  selectedLang: string | null | undefined,
  preferredLang: string | null | undefined,
): T {
  if (variants.length === 0) {
    throw new Error("Cannot choose a primary extension from an empty variant group.");
  }

  const selected = canonicalLang(selectedLang);
  const preferred = canonicalLang(preferredLang);

  return (
    (selected !== LANG_ALL
      ? variants.find((variant) => sameLang(variant.lang, selected))
      : undefined) ??
    (preferred !== LANG_ALL
      ? variants.find((variant) => sameLang(variant.lang, preferred))
      : undefined) ??
    variants.find((variant) => sameLang(variant.lang, LANG_ALL)) ??
    variants.find((variant) => sameLang(variant.lang, "en")) ??
    variants[0]!
  );
}
