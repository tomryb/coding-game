import { describe, expect, it } from "vitest";
import en from "./locales/en/translation.json";
import pl from "./locales/pl/translation.json";

function collectKeys(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object") return prefix ? [prefix] : [];
  return Object.entries(value).flatMap(([key, child]) =>
    collectKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("translation files", () => {
  it("have matching Polish and English keys", () => {
    expect(collectKeys(en).sort()).toEqual(collectKeys(pl).sort());
  });
});
