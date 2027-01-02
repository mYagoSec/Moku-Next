import { test } from "node:test";
import assert from "node:assert/strict";
import type { Extension } from "#lib/server-adapters/types.ts";
import { groupExtensions } from "#lib/core/extensionGrouping.ts";

function extension(overrides: Partial<Extension> & Pick<Extension, "id" | "repositoryId" | "packageName" | "name" | "lang">): Extension {
  const {
    id,
    repositoryId,
    packageName,
    name,
    lang,
    contentType,
    ...rest
  } = overrides;

  return {
    id,
    repositoryId,
    packageName,
    name,
    displayName: name,
    version: "1.0.0",
    contentType: contentType ?? "MANGA",
    lang,
    iconUrl: null,
    isNsfw: false,
    supportsLatest: false,
    apkUrl: null,
    jarUrl: null,
    jarPath: null,
    installed: false,
    enabled: true,
    discoveredAt: "",
    installedAt: null,
    installedVersion: null,
    needsUpdate: null,
    ...rest,
  };
}

const sameRepositoryVariants = [
  extension({ id: "a-all", repositoryId: "repo-a", packageName: "reader.all", name: "Reader (ALL)", lang: "all" }),
  extension({ id: "a-en", repositoryId: "repo-a", packageName: "reader.en", name: "Reader (EN)", lang: "en" }),
  extension({ id: "a-pt", repositoryId: "repo-a", packageName: "reader.pt", name: "Reader (PT-BR)", lang: "pt_BR" }),
];

test("same-name extensions from different repositories remain separate groups", () => {
  const entries = [
    ...sameRepositoryVariants,
    extension({ id: "b-pt", repositoryId: "repo-b", packageName: "other.reader.pt", name: "Reader (PT-BR)", lang: "pt-BR" }),
  ];

  const groups = groupExtensions(entries, "all", null);
  assert.equal(groups.length, 2);

  const repoA = groups.find((group) => group.primary.repositoryId === "repo-a");
  const repoB = groups.find((group) => group.primary.repositoryId === "repo-b");
  assert.ok(repoA);
  assert.ok(repoB);
  assert.equal(repoA.variants.length, 2);
  assert.equal(repoB.variants.length, 0);
  assert.ok([repoA.primary, ...repoA.variants].every((entry) => entry.repositoryId === "repo-a"));
  assert.ok([repoB.primary, ...repoB.variants].every((entry) => entry.repositoryId === "repo-b"));
  assert.notEqual(repoA.key, repoB.key);
});

test("a concrete language filter removes sibling variants from the card group", () => {
  const groups = groupExtensions(sameRepositoryVariants, "all", "pt-BR");
  assert.equal(groups.length, 1);
  const [group] = groups;
  assert.ok(group);
  assert.equal(group.primary.packageName, "reader.pt");
  assert.equal(group.variants.length, 0);
});

test("the unrestricted view keeps all language variants in one repository group", () => {
  const groups = groupExtensions(sameRepositoryVariants, "all", null);
  assert.equal(groups.length, 1);
  const [group] = groups;
  assert.ok(group);
  assert.equal(group.variants.length, 2);
  assert.deepEqual(
    [group.primary, ...group.variants].map((entry) => entry.repositoryId),
    ["repo-a", "repo-a", "repo-a"],
  );
});
