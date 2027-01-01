export type SeriesRouteCacheEntry = {
  id: string
  extensionId?: string | null
  sourceEntryId?: string | null
}

/**
 * Finds a Library item that can safely prime a series route before the server
 * detail request completes. A media ID alone is sufficient for non-source
 * routes; source routes must match both persisted extension and source entry.
 */
export function findCachedMangaForSeriesRoute<T extends SeriesRouteCacheEntry>(
  items: readonly T[],
  mediaId: string,
  extensionId: string,
  sourceEntryId: string,
  hasSource: boolean,
): T | null {
  const item = items.find((candidate) => candidate.id === mediaId)
  if (!item) return null
  if (hasSource && (item.extensionId !== extensionId || item.sourceEntryId !== sourceEntryId)) {
    return null
  }
  return item
}
