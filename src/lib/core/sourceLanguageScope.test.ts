import { test } from "node:test";
import assert from "node:assert/strict";
import { filterSourcesForLanguage } from "#lib/core/sourceLanguageScope.ts";

const variants = [
  { id: "xcomic-pt", name: "XComic", lang: "pt-br" },
  { id: "xcomic-en", name: "XComic", lang: "en" },
  { id: "manga-ball-pt", name: "Manga Ball", lang: "pt_BR" },
];

test("ALL preserves every language variant even when display names are identical", () => {
  assert.deepEqual(
    filterSourcesForLanguage(variants, "all").map((source) => source.id),
    ["xcomic-pt", "xcomic-en", "manga-ball-pt"],
  );
});

test("PT-BR returns only the PT-BR variants", () => {
  assert.deepEqual(
    filterSourcesForLanguage(variants, "pt-BR").map((source) => source.id),
    ["xcomic-pt", "manga-ball-pt"],
  );
});

test("EN returns only the English variants", () => {
  assert.deepEqual(
    filterSourcesForLanguage(variants, "en").map((source) => source.id),
    ["xcomic-en"],
  );
});
