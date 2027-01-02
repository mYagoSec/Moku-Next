import type { Extension } from "#lib/server-adapters/types.ts";

import { choosePrimaryExtensionVariant } from "#lib/core/extensionVariant.ts";
import { t } from "#lib/i18n/index.svelte.ts";

export type Filter = "installed" | "available" | "updates" | "all";
export type Panel  = null | "apk" | "repos";
export type { ContentTypeFilter } from "#lib/types/settings.ts";

export function baseName(name: string): string {
  return name.replace(/\s*\([A-Z0-9-]{2,10}\)\s*$/, "").trim();
}

export function matchesFilter(ext: Extension, filter: Filter): boolean {
  if (filter === "installed") return ext.installed;
  if (filter === "available") return !ext.installed;
  if (filter === "updates")   return ext.needsUpdate ?? false;
  return true;
}

export interface ExtensionGroup {
  base:     string;
  primary:  Extension;
  variants: Extension[];
}

export function groupExtensions(
  extensions: Extension[],
  preferredLang: string | undefined,
  selectedLang: string | null = null,
): ExtensionGroup[] {
  const map = new Map<string, Extension[]>();
  for (const ext of extensions) {
    const key = `${ext.contentType}::${baseName(ext.name)}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(ext);
  }
  return Array.from(map.values()).map((all) => {
    // An explicit language filter must control the row's actual Source/package.
    // The legacy preferred language is only a default when the filter is All.
    const primary = choosePrimaryExtensionVariant(all, selectedLang, preferredLang);
    return { base: baseName(primary.name), primary, variants: all.filter((v) => v.packageName !== primary.packageName) };
  });
}

export function validateUrl(url: string, ext?: string): string | null {
  if (!url.startsWith("http://") && !url.startsWith("https://"))
    return t("extensions.validation.urlScheme");
  if (ext && !url.endsWith(ext))
    return t("extensions.validation.urlFileType", { ext });
  return null;
}

export const FILTERS: Filter[] = ["installed", "available", "updates", "all"];