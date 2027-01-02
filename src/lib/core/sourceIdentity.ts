import { canonicalLang, langBadge } from "#lib/core/lang.ts";
import { baseName } from "#lib/core/extensionGrouping.ts";

export interface SourceIdentityFields {
  name?: string | null;
  displayName?: string | null;
  lang?: string | null;
}

/**
 * Builds the human-readable identity of the exact source attached to a title.
 * Do not infer a language from a user preference or from another source variant.
 */
export function formatSourceLabel(
  sourceName?: string | null,
  source?: SourceIdentityFields | null,
): string | null {
  const name = source?.name?.trim() ?? "";
  const displayName = source?.displayName?.trim() ?? "";
  const lang = source?.lang?.trim() ?? "";
  // Published extension manifests sometimes include the language suffix in
  // the name itself. When lang is authoritative, show it once in normalized form.
  const normalizedName = lang ? baseName(name) : name;

  if (normalizedName && lang) return `${normalizedName} · ${langBadge(canonicalLang(lang))}`;
  if (displayName) return displayName;
  return normalizedName || sourceName?.trim() || null;
}
