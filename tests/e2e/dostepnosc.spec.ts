import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { EKRANY } from "./ekrany";

const szerokoscTresci = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth);
const naruszenia = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.map((v) => `${page.url()} ${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);

for (const [motyw, colorScheme] of [["jasnym", "light"], ["ciemnym", "dark"]] as const) test(`skan dostępności wszystkich ekranów w motywie ${motyw}`, async ({ page }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme });
  await page.addInitScript(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"danie","id":"ciasto-ze-sliwkami"},{"typ":"dj","id":"m-and-ms"}]'));
  const wszystkie: string[] = [];
  for (const adres of EKRANY) {
    await page.goto(adres);
    await page.waitForTimeout(150);
    wszystkie.push(...(await naruszenia(page)));
  }
  await page.goto("/milonga/karnet");
  for (let i = 0; i < 5; i++) await page.getByRole("button", { name: "Odbij wejście" }).click();
  wszystkie.push(...(await naruszenia(page)));
  await page.goto("/sklep");
  await page.getByRole("button", { name: /^Wersja pokazowa/ }).click();
  wszystkie.push(...(await naruszenia(page)));
  await page.goto("/sklep");
  await page.getByRole("button", { name: "Więcej" }).click();
  wszystkie.push(...(await naruszenia(page)));
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Zaloguj", exact: true }).click();
  wszystkie.push(...(await naruszenia(page)));
  await page.getByRole("button", { name: "Zaloguj jako Ola" }).click();
  wszystkie.push(...(await naruszenia(page)));
  expect(wszystkie).toEqual([]);
});

test("nic nie wychodzi poza ekran przy 320 px i przy tekście 200%", async ({ page }) => {
  for (const [szerokosc, skala] of [[320, 1], [390, 2]]) {
    await page.setViewportSize({ width: szerokosc, height: 800 });
    for (const adres of EKRANY) {
      await page.goto(adres);
      await page.addStyleTag({ content: `html{font-size:${106.25 * skala}%}` });
      expect(await szerokoscTresci(page), `${adres} przy ${szerokosc} px i skali ${skala}`).toBeLessThanOrEqual(szerokosc);
    }
  }
});

test("ograniczony ruch: stempel i zmiana ekranu są od razu", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/milonga/karnet");
  await page.getByRole("button", { name: "Odbij wejście" }).click();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.getByRole("button", { name: "Zamknij", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Milonga" })).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test("całą drogę da się przejść klawiaturą", async ({ page }) => {
  await page.goto("/sklep");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Przejdź do treści" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Tytka na\spiątek|Tytka na piątek/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "Tytka na piątek" })).toBeVisible();
  await page.getByRole("button", { name: "Odłóż dla mnie" }).press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Odłożone" })).toBeFocused();
  await page.getByRole("button", { name: /^Wersja pokazowa/ }).press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("button", { name: /^Wersja pokazowa/ })).toBeFocused();
});
