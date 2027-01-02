import type { Extension } from "#lib/server-adapters/types.ts";
import { canonicalLang, LANG_ALL, sameLang } from "#lib/core/lang.ts";
import { choosePrimaryExtensionVariant } from "#lib/core/extensionVariant.ts";

/** Remove a trailing language suffix when grouping published variants. */
export function baseName(name: string): string {
  return name.replace(/\s*\([A-Z0-9-]{2,10}\)\s*$/, "").trim();
}

export interface ExtensionGroup {
  /** Stable identity for this group; repository identity must never be discarded. */
  key: string;
  base: string;
  primary: Extension;
  variants: Extension[];
}

/**
 * Group only variants belonging to the same repository, content type and base
 * name. A concrete language filter also scopes the members passed to the card,
 * so expanding a PT-BR card cannot expose or act on EN/ALL packages.
 */
export function groupExtensions(
  extensions: Extension[],
  preferredLang: string | undefined,
  selectedLang: string | null = null,
): ExtensionGroup[] {
  const buckets = new Map<string, Extension[]>();
  for (const extension of extensions) {
    const base = baseName(extension.name);
    const key = JSON.stringify([extension.repositoryId, extension.contentType, base]);
    const bucket = buckets.get(key);
    if (bucket) bucket.push(extension);
    else buckets.set(key, [extension]);
  }

  const selected = canonicalLang(selectedLang);
  const hasConcreteFilter = selectedLang !== null && selected !== LANG_ALL;
  const groups: ExtensionGroup[] = [];

  for (const [key, all] of buckets) {
    const scoped = hasConcreteFilter
      ? all.filter((extension) => sameLang(extension.lang, selected))
      : all;
    if (scoped.length === 0) continue;

    const primary = choosePrimaryExtensionVariant(scoped, selectedLang, preferredLang);
    groups.push({
      key,
      base: baseName(primary.name),
      primary,
      variants: scoped.filter((extension) => extension.packageName !== primary.packageName),
    });
  }

  return groups;
}
