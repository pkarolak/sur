import { expect, test, type Page } from "@playwright/test";
import { dane, dzienMiesiac } from "../../src/dane";

const memy = dane.pobierzMemy();
const okno = (page: Page) => page.getByRole("dialog", { name: "Mem dnia" });
const widac = (page: Page, nr: number) => expect(okno(page).getByText(dzienMiesiac(memy[nr].data), { exact: true })).toBeVisible();
const miniatura = (page: Page, nr: number) => page.getByRole("main").getByRole("button", { name: memy[nr].obraz.alt });
const spokoj = (page: Page) => expect.poll(() => page.evaluate(() => document.querySelector("dialog[open]")!.getAnimations({ subtree: true }).length)).toBe(0);

async function przesun(page: Page, dx: number, dy: number) {
  await spokoj(page);
  const { width, height } = page.viewportSize()!;
  await page.mouse.move(width / 2, height / 2);
  await page.mouse.down();
  await page.mouse.move(width / 2 + dx * width, height / 2 + dy * height, { steps: 8 });
  await page.mouse.up();
}

async function zamkniete(page: Page, nr: number) {
  await expect(okno(page)).toBeHidden();
  await expect(miniatura(page, nr)).toBeFocused();
  await expect(miniatura(page, nr).locator("img")).toBeVisible();
}

test("powitanie i mem stoją w jednym rzędzie, a przesunięcie go nie otwiera podglądu", async ({ page }) => {
  const rzad = page.getByRole("main").getByRole("list").first();
  for (const width of [375, 430, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    const [ramka, powitanie, mem] = await Promise.all([rzad, ...[0, 1].map((i) => rzad.locator("> li").nth(i))].map(async (e) => (await e.boundingBox())!));
    expect(mem.y).toBe(powitanie.y);
    expect(mem.height).toBeCloseTo(powitanie.height, 0);
    expect(mem.x).toBeLessThan(ramka.x + ramka.width - 24);
    expect(await miniatura(page, 0).locator("img").evaluate((e: HTMLImageElement) => Math.abs(e.width / e.height - e.naturalWidth / e.naturalHeight))).toBeLessThan(0.02);
    await page.getByRole("link", { name: "Mem dnia" }).focus();
    await page.keyboard.press("Tab");
    await expect(miniatura(page, 0)).toBeFocused();
    await expect(miniatura(page, 0)).toBeInViewport({ ratio: 1 });
    await expect(okno(page)).toBeHidden();
  }
});

test("mem otwiera się ze strony Południe i z galerii, przesuwa się i zamyka", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const wpisy = await page.evaluate(() => history.length);
  await miniatura(page, 0).click();
  await widac(page, 0);
  const { width, height } = page.viewportSize()!;
  await spokoj(page);
  const srodek = (await okno(page).getByRole("img").boundingBox())!;
  expect(Math.abs(srodek.x + srodek.width / 2 - width / 2)).toBeLessThan(1);
  expect(Math.abs(srodek.y + srodek.height / 2 - height / 2)).toBeLessThan(1);
  await przesun(page, 0.4, 0);
  await widac(page, 0);
  await przesun(page, -0.45, 0);
  await widac(page, 1);
  await page.keyboard.press("ArrowLeft");
  await widac(page, 0);
  await przesun(page, 0, 0.3);
  await zamkniete(page, 0);
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole("link", { name: "Mem dnia" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Memy dnia" })).toBeVisible();
  await expect(page.locator("html[data-ruch]")).toHaveCount(0);
  await expect(page.getByRole("main").locator("[data-mem]")).toHaveCount(memy.length);
  for (const [nr, zamknij] of [
    [1, () => okno(page).getByRole("button", { name: "Zamknij" }).click()],
    [2, () => page.keyboard.press("Escape")],
    [3, () => page.goBack()],
  ] as const) {
    await miniatura(page, nr).click();
    await przesun(page, -0.45, 0);
    await widac(page, nr + 1);
    await spokoj(page);
    await zamknij();
    await zamkniete(page, nr + 1);
    await expect(page).toHaveURL(/\/mem-dnia$/);
  }
  expect(await page.evaluate(() => history.length)).toBe(wpisy + 2);
  await page.getByRole("button", { name: "Wstecz" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Południe" })).toBeVisible();
});
