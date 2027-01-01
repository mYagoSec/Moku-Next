import { test } from "node:test"
import assert from "node:assert/strict"
import { findCachedMangaForSeriesRoute } from "#lib/core/seriesRouteCache.ts"

const library = [
  { id: "media-pt", extensionId: "42", sourceEntryId: "pt-entry", title: "Same work", thumbnailUrl: "cached-pt" },
  { id: "media-en", extensionId: "42", sourceEntryId: "en-entry", title: "Same work", thumbnailUrl: "cached-en" },
]

test("a source route reuses the cached Library row for the exact media and source entry", () => {
  assert.equal(
    findCachedMangaForSeriesRoute(library, "media-pt", "42", "pt-entry", true),
    library[0],
  )
})

test("a source route refuses a cached row from another variant", () => {
  assert.equal(
    findCachedMangaForSeriesRoute(library, "media-pt", "42", "en-entry", true),
    null,
  )
})

test("a source route never guesses from title or extension alone", () => {
  assert.equal(
    findCachedMangaForSeriesRoute(library, "missing", "42", "pt-entry", true),
    null,
  )
})

test("a non-source route can reuse an exact media ID", () => {
  assert.equal(
    findCachedMangaForSeriesRoute(library, "media-en", "_", "_", false),
    library[1],
  )
})
