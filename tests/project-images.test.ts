import test from "node:test";
import assert from "node:assert/strict";
import { projectImageUrl } from "../lib/project-images";
import { resolveStorageUrl } from "../lib/storage-urls";

test("resolves migrated project image paths to the production CDN by default", () => {
  const envNames = [
    "STORAGE_MAIN_DOMAIN",
    "NEXT_PUBLIC_STORAGE_MAIN_DOMAIN",
    "STORAGE_PUBLIC_URL",
    "NEXT_PUBLIC_STORAGE_URL",
    "STORAGE_ENDPOINT",
    "STORAGE_FOLDER",
    "STORAGE_BASE_FOLDER",
    "STORAGE_PREFIX",
  ] as const;
  const previous = new Map(envNames.map((name) => [name, process.env[name]]));

  try {
    for (const name of envNames) delete process.env[name];
    assert.equal(
      resolveStorageUrl("project-images/owner/site.webp"),
      "https://cdn.macm.dev/portfolio-macm/project-images/owner/site.webp",
    );
  } finally {
    for (const name of envNames) {
      const value = previous.get(name);
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test("removes the legacy placeholder path and its URL variants", () => {
  for (const value of [
    "/placeholder.svg",
    "placeholder.svg",
    "/placeholder.svg?width=800",
    "https://macm.dev/placeholder.svg",
    "https://cdn.example.com/assets/placeholder.svg#preview",
  ]) {
    assert.equal(projectImageUrl(value), null, `${value} should be treated as missing media`);
  }
});

test("preserves real project image URLs and handles empty values", () => {
  assert.equal(projectImageUrl("  "), null);
  assert.equal(projectImageUrl(null), null);
  assert.equal(projectImageUrl("https://cdn.macm.dev/project.webp"), "https://cdn.macm.dev/project.webp");
});

test("handles long slash-heavy paths without regex processing", () => {
  const trailingSlashes = "/placeholder.svg" + "/".repeat(250_000);
  const slashOnly = "/".repeat(250_000);

  assert.equal(projectImageUrl(trailingSlashes), null);
  assert.equal(projectImageUrl(slashOnly), slashOnly);
});
