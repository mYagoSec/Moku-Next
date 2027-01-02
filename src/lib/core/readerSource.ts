export interface ReaderChapterIdentity {
  id: string
  mediaId: string | null
  sourceId: string
}

/**
 * Accept an inventory only when every row belongs to the requested title and
 * Source and the requested chapter is present. Never merge or guess by title,
 * number, language label or another Source.
 */
export function validateReaderSourceChapters<T extends ReaderChapterIdentity>(
  mediaId: string,
  sourceId: string,
  chapterId: string,
  chapters: T[],
): T[] | null {
  if (!mediaId || !sourceId || !chapterId || chapters.length === 0) return null
  if (chapters.some(chapter => chapter.mediaId !== mediaId || chapter.sourceId !== sourceId)) return null
  return chapters.some(chapter => chapter.id === chapterId) ? chapters : null
}

export interface ReaderSourceSnapshot<T> {
  mediaId: string
  sourceId: string
  chapters: T[]
  sourceLabel?: string | null
}

/** Patch only the reader's current Source snapshot, never a sibling Source. */
export function patchReaderSourceSnapshot<T>(
  snapshot: ReaderSourceSnapshot<T> | null,
  mediaId: string,
  update: (chapters: T[]) => T[],
): ReaderSourceSnapshot<T> | null {
  if (!snapshot || snapshot.mediaId !== mediaId) return snapshot
  return { ...snapshot, chapters: update(snapshot.chapters) }
}

/** Return a label only for the exact Source held by the reader snapshot. */
export function readerSourceLabelFromSnapshot<T>(
  snapshot: ReaderSourceSnapshot<T> | null,
  mediaId: string,
  sourceId: string,
): string | null {
  if (!snapshot || snapshot.mediaId !== mediaId || snapshot.sourceId !== sourceId) return null
  return snapshot.sourceLabel ?? null
}

/** Mirror the title-level progress mapping for chapters loaded from one Source. */
export function readerPageFromProgress(
  progress: { progress: number; completed: boolean } | null,
  pageCount: number | null,
): number | undefined {
  if (!progress || progress.completed || progress.progress <= 0 || !pageCount || pageCount <= 0) return undefined
  return Math.max(1, Math.round(progress.progress * pageCount))
}

/** Prefer the current reader Source snapshot, then the title's active inventory. */
export function findReaderChapterRecord<T extends { id: string }>(
  snapshot: ReaderSourceSnapshot<T> | null,
  mediaId: string,
  chapterId: string,
  activeChapters: T[],
): T | undefined {
  if (snapshot?.mediaId === mediaId) {
    const scoped = snapshot.chapters.find(chapter => chapter.id === chapterId)
    if (scoped) return scoped
  }
  return activeChapters.find(chapter => chapter.id === chapterId)
}
