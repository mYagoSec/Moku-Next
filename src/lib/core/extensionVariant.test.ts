import { test } from "node:test";
import assert from "node:assert/strict";
import { choosePrimaryExtensionVariant } from "./extensionVariant.ts";

const variants = [
  { packageName: "example.all", lang: "all" },
  { packageName: "example.en", lang: "en" },
  { packageName: "example.pt", lang: "pt-BR" },
];

test("an explicit PT-BR filter chooses the PT-BR package over an ALL preference", () => {
  assert.equal(
    choosePrimaryExtensionVariant(variants, "pt-BR", "all").packageName,
    "example.pt",
  );
});

test("an explicit EN filter chooses EN over a saved PT-BR preference", () => {
  assert.equal(
    choosePrimaryExtensionVariant(variants, "en", "pt-BR").packageName,
    "example.en",
  );
});

test("All uses the saved preferred language when available", () => {
  assert.equal(
    choosePrimaryExtensionVariant(variants, null, "pt-BR").packageName,
    "example.pt",
  );
});

test("All with no specific preference keeps the native ALL variant as primary", () => {
  assert.equal(
    choosePrimaryExtensionVariant(variants, null, "all").packageName,
    "example.all",
  );
});

test("language aliases are compared canonically", () => {
  const aliases = [
    { packageName: "example.pt", lang: "pt_BR" },
    { packageName: "example.en", lang: "en" },
  ];
  assert.equal(
    choosePrimaryExtensionVariant(aliases, "pt-BR", "all").packageName,
    "example.pt",
  );
});
