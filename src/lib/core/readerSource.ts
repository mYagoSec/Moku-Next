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
