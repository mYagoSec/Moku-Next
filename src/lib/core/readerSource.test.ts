import { test } from "node:test";
import assert from "node:assert/strict";
import { validateReaderSourceChapters, type ReaderChapterIdentity } from "#lib/core/readerSource.ts";

const chapter = (id: string, mediaId = "media-1", sourceId = "source-a"): ReaderChapterIdentity => ({
  id, mediaId, sourceId,
});

test("accepts a source inventory only when the exact requested chapter is present", () => {
  const rows = [chapter("chapter-1"), chapter("chapter-2")];
  assert.deepEqual(validateReaderSourceChapters("media-1", "source-a", "chapter-2", rows), rows);
});

test("rejects a mixed-source inventory instead of merging chapter variants", () => {
  const rows = [chapter("chapter-1"), chapter("chapter-2", "media-1", "source-b")];
  assert.equal(validateReaderSourceChapters("media-1", "source-a", "chapter-1", rows), null);
});

test("rejects chapters from another media even when Source ID matches", () => {
  assert.equal(validateReaderSourceChapters("media-1", "source-a", "chapter-2", [
    chapter("chapter-1"), chapter("chapter-2", "media-2", "source-a"),
  ]), null);
});

test("rejects a response that does not contain the requested chapter", () => {
  assert.equal(validateReaderSourceChapters("media-1", "source-a", "missing", [chapter("chapter-1")]), null);
});

test("rejects an empty inventory and incomplete identities", () => {
  assert.equal(validateReaderSourceChapters("media-1", "source-a", "chapter-1", []), null);
  assert.equal(validateReaderSourceChapters("", "source-a", "chapter-1", [chapter("chapter-1")]), null);
});
