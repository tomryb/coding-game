import { expect, test } from "@playwright/test";
import path from "node:path";

test("strona glowna pokazuje edytor blokow", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /Zrozum, jak działa program/i })).toBeVisible();
  await expect(page.getByRole("region", { name: "Edytor bloków Mali" })).toBeVisible();
  await expect(page.getByRole("button", { name: "+ Idź do przodu" })).toBeVisible();
});

test("strona nie ma oczywistych naruszen WCAG", async ({ page }) => {
  await page.goto("/");
  await page.addScriptTag({
    path: path.resolve(process.cwd(), "../../node_modules/axe-core/axe.min.js"),
  });

  const violations = await page.evaluate(async () => {
    const axeWindow = (window as typeof window & {
      axe: { run: (context: Document) => Promise<{ violations: unknown[] }> };
    }).axe;
    return (await axeWindow.run(document)).violations;
  });

  expect(violations).toEqual([]);
});

test("ustawienia pozwalaja przełączyć język", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("mali-language", "pl");
  });
  await page.goto("/settings");

  await expect(page.getByRole("heading", { name: "Ustawienia" })).toBeVisible();
  await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Angielski" }).click();

  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
});

test("interfejs zachowuje czytelny układ na telefonie i tablecie", async ({ page }) => {
  for (const viewport of [
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Zrozum|Understand/i })).toBeVisible();
    await expect(page.getByRole("region", { name: /Edytor|editor/i })).toBeVisible();
  }
});
