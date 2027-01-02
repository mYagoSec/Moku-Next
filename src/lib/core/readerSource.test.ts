import { test } from "node:test";
import assert from "node:assert/strict";
import { findReaderChapterRecord, patchReaderSourceSnapshot, readerPageFromProgress, readerSourceLabelFromSnapshot, validateReaderSourceChapters, type ReaderChapterIdentity } from "#lib/core/readerSource.ts";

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

test("patches read/download state only inside the matching reader Source snapshot", () => {
  const snapshot = {
    mediaId: "media-1",
    sourceId: "source-b",
    chapters: [{ id: "chapter-1", read: false }, { id: "chapter-2", read: false }],
  };
  const updated = patchReaderSourceSnapshot(snapshot, "media-1", rows =>
    rows.map(row => row.id === "chapter-2" ? { ...row, read: true } : row),
  );
  assert.equal(updated?.sourceId, "source-b");
  assert.equal(updated?.chapters[0].read, false);
  assert.equal(updated?.chapters[1].read, true);
  assert.equal(snapshot.chapters[1].read, false);
});

test("does not apply a reader Source patch to another title", () => {
  const snapshot = {
    mediaId: "media-1",
    sourceId: "source-b",
    chapters: [{ id: "chapter-1", downloaded: false }],
  };
  const updated = patchReaderSourceSnapshot(snapshot, "media-2", rows =>
    rows.map(row => ({ ...row, downloaded: true })),
  );
  assert.equal(updated, snapshot);
  assert.equal(updated?.chapters[0].downloaded, false);
});

test("exposes the label only for the exact Source snapshot", () => {
  const snapshot = {
    mediaId: "media-1",
    sourceId: "source-b",
    sourceLabel: "Manga Ball · PT-BR",
    chapters: [chapter("chapter-1", "media-1", "source-b")],
  };
  assert.equal(readerSourceLabelFromSnapshot(snapshot, "media-1", "source-b"), "Manga Ball · PT-BR");
  assert.equal(readerSourceLabelFromSnapshot(snapshot, "media-1", "source-a"), null);
  assert.equal(readerSourceLabelFromSnapshot(snapshot, "media-2", "source-b"), null);
});

test("maps alternate-source progress to a one-based resume page", () => {
  assert.equal(readerPageFromProgress({ progress: 0.75, completed: false }, 12), 9);
  assert.equal(readerPageFromProgress({ progress: 0.01, completed: false }, 12), 1);
});

test("does not create a resume page for missing, completed or invalid progress", () => {
  assert.equal(readerPageFromProgress(null, 12), undefined);
  assert.equal(readerPageFromProgress({ progress: 0.9, completed: true }, 12), undefined);
  assert.equal(readerPageFromProgress({ progress: 0, completed: false }, 12), undefined);
  assert.equal(readerPageFromProgress({ progress: 0.9, completed: false }, 0), undefined);
});

test("reader page loading uses its alternate Source record before the active inventory", () => {
  const alternate = chapter("chapter-b", "media-1", "source-b");
  const active = chapter("chapter-a", "media-1", "source-a");
  const snapshot = {
    mediaId: "media-1",
    sourceId: "source-b",
    chapters: [alternate],
  };
  assert.equal(findReaderChapterRecord(snapshot, "media-1", "chapter-b", [active]), alternate);
  assert.equal(findReaderChapterRecord(snapshot, "media-1", "chapter-a", [active]), active);
  assert.equal(findReaderChapterRecord(snapshot, "media-2", "chapter-b", [active]), undefined);
});
