import type { Extension } from "#lib/server-adapters/types.ts";
import { t } from "#lib/i18n/index.svelte.ts";

export type { ContentTypeFilter } from "#lib/types/settings.ts";
export { baseName, groupExtensions } from "#lib/core/extensionGrouping.ts";
export type { ExtensionGroup } from "#lib/core/extensionGrouping.ts";

export type Filter = "installed" | "available" | "updates" | "all";
export type Panel  = null | "apk" | "repos";

export function matchesFilter(ext: Extension, filter: Filter): boolean {
  if (filter === "installed") return ext.installed;
  if (filter === "available") return !ext.installed;
  if (filter === "updates")   return ext.needsUpdate ?? false;
  return true;
}

export function validateUrl(url: string, ext?: string): string | null {
  if (!url.startsWith("http://") && !url.startsWith("https://"))
    return t("extensions.validation.urlScheme");
  if (ext && !url.endsWith(ext))
    return t("extensions.validation.urlFileType", { ext });
  return null;
}

export const FILTERS: Filter[] = ["installed", "available", "updates", "all"];
