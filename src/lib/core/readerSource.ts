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
