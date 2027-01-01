import { expect, test, type Page } from "@playwright/test";

const ZAKLADKI = ["/", "/restauracja", "/sklep", "/gospodarstwo", "/milonga"];
const motyw = (page: Page) => page.evaluate(() => document.documentElement.dataset.motyw);
const pasek = (page: Page) => page.locator('meta[name="theme-color"]').getAttribute("content");
const menu = (page: Page) => page.getByRole("dialog", { name: "Więcej" });
const otworzMenu = async (page: Page) => {
  await page.getByRole("button", { name: "Więcej" }).click();
  await expect(menu(page)).toBeVisible();
};

test("każda zakładka ma w rogu logowanie i menu", async ({ page }) => {
  for (const szerokosc of [320, 390]) {
    await page.setViewportSize({ width: szerokosc, height: 844 });
    for (const adres of ZAKLADKI) {
      await page.goto(adres);
      const naglowek = page.locator("header[data-naglowek]");
      await expect(naglowek.getByRole("button")).toHaveCount(2);
      for (const nazwa of ["Zaloguj", "Więcej"]) {
        const r = (await naglowek.getByRole("button", { name: nazwa, exact: true }).boundingBox())!;
        expect(Math.min(r.width, r.height)).toBeGreaterThanOrEqual(44);
      }
      await expect(naglowek.getByRole("link")).toHaveCount(0);
      const maly = naglowek.locator(":scope > span").first();
      expect(await maly.evaluate((e) => e.scrollWidth - e.clientWidth), `${adres} ${szerokosc}`).toBeLessThanOrEqual(0);
    }
  }
});

test("przyciski są tak samo daleko od góry jak od boku", async ({ page }) => {
  for (const szerokosc of [320, 390, 1280]) {
    await page.setViewportSize({ width: szerokosc, height: 844 });
    for (const adres of ZAKLADKI) {
      await page.goto(adres);
      const naglowek = (await page.locator("header[data-naglowek]").boundingBox())!;
      const r = (await page.getByRole("button", { name: "Więcej" }).boundingBox())!;
      expect(naglowek.x + naglowek.width - r.x - r.width, `${adres} ${szerokosc}`).toBe(r.y);
    }
  }
});

test("tytuł zakładki stoi w wierszu przycisków, mieści się obok nich i nie rusza się po przewinięciu", async ({ page }) => {
  for (const [szerokosc, skala] of [[320, 1], [390, 1], [390, 2], [1280, 1]]) {
    await page.setViewportSize({ width: szerokosc, height: 844 });
    for (const adres of ZAKLADKI.slice(1)) {
      await page.goto(adres, { waitUntil: "networkidle" });
      await page.addStyleTag({ content: `html{font-size:${106.25 * skala}%}` });
      const opis = `${adres} ${szerokosc} x${skala}`;
      const tytul = page.locator("header > span").first();
      const polozenie = async () => [(await tytul.boundingBox())!, (await page.getByRole("button", { name: "Zaloguj", exact: true }).boundingBox())!];
      const przed = await polozenie();
      const [t, k] = przed;
      expect(t.y + t.height / 2, opis).toBeCloseTo(k.y + k.height / 2, 0);
      expect(t.x + t.width, opis).toBeLessThan(k.x);
      expect(await tytul.evaluate((e) => e.scrollWidth - e.clientWidth), opis).toBeLessThanOrEqual(0);
      await page.evaluate(() => scrollTo(0, 200));
      await expect(page.locator("header > .szklo")).toBeVisible();
      expect(await polozenie(), opis).toEqual(przed);
    }
  }
});

test("logo ma wspólną oś z przyciskami, a po przewinięciu dochodzi tylko szkło", async ({ page }) => {
  for (const szerokosc of [320, 390]) {
    await page.setViewportSize({ width: szerokosc, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: "Południe" })).toBeAttached();
    const logo = page.locator("header img");
    const konto = page.getByRole("button", { name: "Zaloguj", exact: true });
    const polozenie = async () => [(await logo.boundingBox())!, (await konto.boundingBox())!];
    const przed = await polozenie();
    const [l, k] = przed;
    expect(l.x + l.width).toBeLessThan(k.x - 40);
    expect(l.y + l.height / 2).toBeCloseTo(k.y + k.height / 2, 0);
    const wysokosc = await page.evaluate(() => document.documentElement.scrollHeight);

    const szklo = page.locator("header > .szklo");
    await expect(szklo).toBeHidden();
    await page.evaluate(() => scrollTo(0, 400));
    await expect(szklo).toBeVisible();
    expect((await szklo.boundingBox())!).toMatchObject({ x: 0, y: 0, width: szerokosc });
    expect(await polozenie()).toEqual(przed);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(wysokosc);

    await page.mouse.click(k.x + k.width + 30, k.y + k.height / 2);
    await expect(menu(page)).toBeVisible();
    expect(await page.evaluate(() => scrollY)).toBe(400);
  }
});

test("logowanie, konto i wylogowanie", async ({ page }) => {
  const zadania: string[] = [];
  await page.goto("/sklep", { waitUntil: "networkidle" });
  page.on("request", (r) => !["GET", "HEAD"].includes(r.method()) && zadania.push(r.url()));
  await page.getByRole("button", { name: "Zaloguj", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("link", { name: /^Ulubione/ })).toBeVisible();
  await page.getByRole("button", { name: "Zaloguj jako Ola" }).click();
  await expect(page.getByRole("heading", { name: "Ola" })).toBeFocused();
  await page.getByRole("dialog").getByRole("link", { name: "Klub Południa" }).click();
  await expect(page).toHaveURL(/\/klub$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/sklep$/);
  await page.goto("/milonga");
  await page.getByRole("button", { name: "Konto" }).click();
  await page.getByRole("dialog").getByRole("link", { name: /^Ulubione/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Ulubione" })).toBeVisible();
  await page.getByRole("button", { name: "Wstecz" }).click();
  await page.getByRole("button", { name: "Konto" }).click();
  await page.getByRole("button", { name: "Wyloguj" }).click();
  await expect(page.getByRole("heading", { name: "Zaloguj się" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Zaloguj", exact: true })).toBeFocused();
  expect(zadania).toEqual([]);
});

test("menu zamyka dotknięcie obok, Escape i powrót", async ({ page }) => {
  await page.goto("/sklep");
  await page.goto("/restauracja");
  await otworzMenu(page);
  await page.mouse.click(40, 600);
  await expect(menu(page)).toBeHidden();
  await expect(page).toHaveURL(/\/restauracja$/);
  await otworzMenu(page);
  await page.keyboard.press("Escape");
  await expect(menu(page)).toBeHidden();
  await expect(page.getByRole("button", { name: "Więcej" })).toBeFocused();
  await otworzMenu(page);
  await page.goBack();
  await expect(menu(page)).toBeHidden();
  await expect(page).toHaveURL(/\/restauracja$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/sklep$/);
});

test("z menu wchodzi się na pełny ekran, a Wstecz wraca na zakładkę", async ({ page }) => {
  await page.goto("/gospodarstwo");
  for (const nazwa of ["Polityka prywatności", "Ustawienia"]) {
    await otworzMenu(page);
    await menu(page).getByRole("link", { name: nazwa }).click();
    await expect(page.getByRole("heading", { level: 1, name: nazwa })).toBeVisible();
    await page.getByRole("button", { name: "Wstecz" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Gospodarstwo" })).toBeVisible();
    await expect(menu(page)).toBeHidden();
  }
});

test("motyw idzie za systemem, a wybór zostaje i jest gotowy przed pierwszym rysowaniem", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/sklep");
  expect(await motyw(page)).toBe("ciemny");
  const ciemnyPasek = await pasek(page);
  await page.emulateMedia({ colorScheme: "light" });
  await expect.poll(() => motyw(page)).toBe("jasny");
  expect(await pasek(page)).not.toBe(ciemnyPasek);

  await otworzMenu(page);
  const przelacznik = page.getByRole("switch", { name: "Ciemny wygląd" });
  await expect(przelacznik).not.toBeChecked();
  await przelacznik.click();
  await expect(przelacznik).toBeChecked();
  expect(await motyw(page)).toBe("ciemny");

  // Motyw musi już być, gdy przeglądarka zaczyna czytać treść strony.
  await page.addInitScript(() => {
    new MutationObserver((_, o) => {
      if (!document.body) return;
      (window as unknown as { naStarcie?: string }).naStarcie = document.documentElement.dataset.motyw;
      o.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/milonga");
  expect(await page.evaluate(() => (window as unknown as { naStarcie?: string }).naStarcie)).toBe("ciemny");
  expect(await pasek(page)).toBe(ciemnyPasek);
  await expect(page.locator('meta[name="theme-color"]')).toHaveCount(1);

  await page.goto("/ustawienia");
  await expect(page.getByRole("radio", { name: "Ciemny" })).toBeChecked();
  await page.getByText("Systemowy", { exact: true }).click();
  await expect.poll(() => motyw(page)).toBe("jasny");
});

test("ustawienia: domyślny mail dotyczy wszystkich dań, a zapis da się wyczyścić i przywrócić", async ({ page }) => {
  await page.goto("/ustawienia");
  await expect(page.getByRole("button", { name: "Nic nie jest zapisane" })).toBeDisabled();
  await page.evaluate(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"danie","id":"ciasto-ze-sliwkami"}]'));
  await page.reload();
  await page.getByText("Mail, gdy wraca").click();
  await page.goto("/ulubione");
  await expect(page.getByRole("radio", { name: "Mail, gdy wraca" })).toBeChecked();
  await page.goto("/ustawienia");
  await page.getByRole("button", { name: "Wyczyść zapisane dane" }).click();
  await expect(page.getByRole("radio", { name: "Mail, gdy jest" })).toBeChecked();
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await page.getByRole("button", { name: "Cofnij" }).click();
  await expect(page.getByRole("radio", { name: "Mail, gdy wraca" })).toBeChecked();
  expect(await page.evaluate(() => localStorage.getItem("poludnie.ulubione.v1"))).toContain("ciasto");
});
