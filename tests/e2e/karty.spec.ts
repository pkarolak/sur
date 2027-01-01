import { expect, test, type Page } from "@playwright/test";

const tytul = (page: Page, nazwa: string) => expect(page.getByRole("heading", { level: 1, name: nazwa, exact: true })).toBeVisible();
const zakladka = (page: Page, nazwa: string) => page.getByRole("navigation", { name: "Zakładki" }).getByRole("link", { name: nazwa });
const aktywna = (page: Page, nazwa: string) => expect(zakladka(page, nazwa)).toHaveAttribute("aria-current", "page");
const zamknij = (page: Page) => page.getByRole("button", { name: "Zamknij", exact: true }).click();
const przewiniecie = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

/** W trakcie przejścia dotknięcia nie działają, a Playwright, ponawiając kliknięcie, sam przewija stronę. */
const spokoj = (page: Page) => expect(page.locator("html[data-ruch]")).toHaveCount(0);

async function sciagnij(page: Page) {
  const { width, height } = page.viewportSize()!;
  await spokoj(page);
  await page.mouse.move(width / 2, 120);
  await page.mouse.down();
  await page.mouse.move(width / 2, 120 + height * 0.5, { steps: 8 });
  await expect(page.locator(".pod-karta h1")).toHaveText("Restauracja");
  await page.mouse.up();
}

test("karta zamyka się na cztery sposoby i odsłania ten sam ekran", async ({ page }) => {
  await page.goto("/restauracja?stan=wieczor", { waitUntil: "networkidle" });
  const danie = page.locator("#jutro").getByRole("link").first();
  // Zakładka z otwartą kartą nie może jej potem otworzyć od nowa, bo pod spodem leżałby Sklep.
  await danie.click();
  await expect(page).toHaveURL(/\/restauracja\/[a-z-]+$/);
  await zakladka(page, "Sklep").click();
  await tytul(page, "Sklep i piekarnia");
  await zakladka(page, "Restauracja").click();
  await expect(page).toHaveURL(/\/restauracja\?stan=wieczor$/);

  await danie.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const przed = await przewiniecie(page);
  const wpisy = (await page.evaluate(() => history.length)) + 1;
  const sposoby = { krzyżyk: zamknij, ściągnięcie: sciagnij, Esc: (p: Page) => p.keyboard.press("Escape"), "powrót przeglądarki": (p: Page) => p.goBack() };
  for (const [nazwa, zamyka] of Object.entries(sposoby)) {
    await test.step(nazwa, async () => {
      await spokoj(page);
      await danie.click();
      await expect(page).toHaveURL(/\/restauracja\/[a-z-]+$/);
      await expect(page.getByRole("button", { name: "Zamknij", exact: true })).toBeVisible();
      await zamyka(page);
      await expect(page).toHaveURL(/\/restauracja\?stan=wieczor$/);
      await tytul(page, "Restauracja");
      await aktywna(page, "Restauracja");
      await expect.poll(() => przewiniecie(page)).toBe(przed);
      await expect(page.locator(".pod-karta")).toHaveCount(0);
      expect(await page.evaluate(() => history.length)).toBe(wpisy);
    });
  }
});

test("karty leżą jedna na drugiej, a zakładka się nie zmienia", async ({ page }) => {
  await page.goto("/restauracja");
  const otworz = async () => {
    await page.locator("#dzis-dorsz-w-pesto").getByRole("link").click();
    await page.getByRole("main").getByRole("link", { name: /^Sałata/ }).click();
    await tytul(page, "Sałata");
    await aktywna(page, "Restauracja");
  };
  await otworz();
  await zamknij(page);
  await expect(page).toHaveURL(/\/restauracja\/dorsz-w-pesto$/);
  await zamknij(page);
  await tytul(page, "Restauracja");

  await otworz();
  await zakladka(page, "Restauracja").click();
  await tytul(page, "Restauracja");

  await otworz();
  await zakladka(page, "Milonga").click();
  await tytul(page, "Milonga");
  await page.goBack();
  await tytul(page, "Restauracja");
});

test("karta otwarta z linku zamyka się do swojej zakładki i zastępuje wpis w historii", async ({ page }) => {
  for (const [adres, nazwa] of [["/gospodarstwo/przepisy/salatka-z-rukola", "Gospodarstwo"], ["/sklep/tytka-na-piatek", "Sklep i piekarnia"]]) {
    await page.goto(adres);
    const wpisy = await page.evaluate(() => history.length);
    await zamknij(page);
    await tytul(page, nazwa);
    expect(await page.evaluate(() => history.length)).toBe(wpisy);
  }
});
