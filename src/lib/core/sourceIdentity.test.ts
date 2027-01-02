import { test } from "node:test";
import assert from "node:assert/strict";
import { formatSourceLabel } from "#lib/core/sourceIdentity.ts";

test("formats a Portuguese source variant from its own language identity", () => {
  assert.equal(
    formatSourceLabel("XComic", { name: "XComic", displayName: "XComic (PT-BR)", lang: "pt_BR" }),
    "XComic · PT-BR",
  );
});

test("formats an English variant without borrowing another variant's language", () => {
  assert.equal(
    formatSourceLabel("Manga Ball", { name: "Manga Ball", displayName: "Manga Ball (EN)", lang: "en" }),
    "Manga Ball · EN",
  );
});

test("keeps an explicit ALL language code visible", () => {
  assert.equal(
    formatSourceLabel("Shared source", { name: "Shared source", displayName: "Shared source", lang: "all" }),
    "Shared source · ALL",
  );
});

test("uses the server display name when a legacy record has no language field", () => {
  assert.equal(
    formatSourceLabel("XComic", { name: "XComic", displayName: "XComic (PT-BR)" }),
    "XComic (PT-BR)",
  );
});

test("retains the legacy source name when the extension is unavailable", () => {
  assert.equal(formatSourceLabel("Legacy XComic · PT-BR", null), "Legacy XComic · PT-BR");
});

test("does not invent a source label when both identities are absent", () => {
  assert.equal(formatSourceLabel(null, null), null);
});

test("does not repeat a language suffix already included in the extension name", () => {
  assert.equal(
    formatSourceLabel("Manga Ball (PT-BR)", {
      name: "Manga Ball (PT-BR)",
      displayName: "Manga Ball (PT-BR)",
      lang: "pt_BR",
    }),
    "Manga Ball · PT-BR",
  );
});
