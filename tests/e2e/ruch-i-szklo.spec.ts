import { expect, test, type Page } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import sharp from "sharp";

const arkusz = (page: Page) => page.getByRole("dialog");
const otworz = async (page: Page) => {
  await page.getByRole("button", { name: /^Wersja pokazowa/ }).click();
  await expect(arkusz(page)).toBeVisible();
  await expect.poll(() => przesuniecie(page)).toBe(0);
};
const przesuniecie = (page: Page) =>
  page.locator("dialog[open] [data-uchwyt]").evaluate((e) => Math.round(new DOMMatrixReadOnly(getComputedStyle(e.parentElement!).transform).m42));
const zlap = async (page: Page) => {
  const r = (await page.locator("dialog[open] [data-uchwyt]").boundingBox())!;
  const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  return { x, y };
};

test.describe("arkusz idzie za palcem", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/restauracja");
    await otworz(page);
  });

  test("puszczony blisko wraca na miejsce", async ({ page }) => {
    const { x, y } = await zlap(page);
    await page.mouse.move(x, y + 90, { steps: 6 });
    expect(Math.abs((await przesuniecie(page)) - 90)).toBeLessThanOrEqual(1);
    // Palec stoi, więc liczy się odległość, a nie prędkość.
    await page.waitForTimeout(150);
    await page.mouse.move(x, y + 91);
    await page.mouse.up();
    await expect.poll(() => przesuniecie(page)).toBe(0);
    await expect(arkusz(page)).toBeVisible();
  });

  test("przeciągnięty daleko się zamyka i oddaje fokus", async ({ page }) => {
    const { x, y } = await zlap(page);
    const wysokosc = (await page.locator("dialog[open] [data-uchwyt]").evaluate((e) => e.parentElement!.offsetHeight));
    await page.mouse.move(x, y + wysokosc * 0.5, { steps: 10 });
    await page.waitForTimeout(150);
    await page.mouse.move(x, y + wysokosc * 0.5 + 1);
    await page.mouse.up();
    await expect(arkusz(page)).toBeHidden();
    await expect(page.getByRole("button", { name: /^Wersja pokazowa/ })).toBeFocused();
  });

  test("szybki ruch w dół zamyka go mimo małej odległości", async ({ page }) => {
    const { x, y } = await zlap(page);
    for (const d of [20, 50, 85, 120]) await page.mouse.move(x, y + d);
    await page.mouse.up();
    await expect(arkusz(page)).toBeHidden();
  });

  test("w górę stawia opór", async ({ page }) => {
    const { x, y } = await zlap(page);
    await page.mouse.move(x, y - 100, { steps: 5 });
    expect(await przesuniecie(page)).toBeGreaterThan(-20);
    await page.mouse.up();
    await expect.poll(() => przesuniecie(page)).toBe(0);
  });

  test("można go złapać w połowie zamykania", async ({ page }) => {
    await page.evaluate(() => {
      const panel = document.querySelector<HTMLElement>("dialog[open] [data-uchwyt]")!.parentElement!;
      const uchwyt = panel.querySelector<HTMLElement>("[data-uchwyt]")!;
      uchwyt.setPointerCapture = () => {};
      const zdarzenie = (typ: string) => uchwyt.dispatchEvent(new PointerEvent(typ, { clientY: 300, button: 0, pointerId: 1 }));
      [...document.querySelectorAll("dialog button")].find((b) => b.textContent === "Gotowe")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      const gdzie = () => new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42;
      const czekaj = () => {
        if (gdzie() < 20) return void requestAnimationFrame(czekaj);
        zdarzenie("pointerdown");
        document.documentElement.dataset.zlapany = String(gdzie());
        zdarzenie("pointerup");
      };
      czekaj();
    });
    await expect.poll(() => page.evaluate(() => Number(document.documentElement.dataset.zlapany ?? 0))).toBeGreaterThan(0);
    await expect.poll(() => przesuniecie(page)).toBe(0);
    await expect(arkusz(page)).toBeVisible();
  });

  test("Esc i dotknięcie tła też zamykają", async ({ page }) => {
    await page.keyboard.press("Escape");
    await expect(arkusz(page)).toBeHidden();
    await otworz(page);
    await page.mouse.click(5, 5);
    await expect(arkusz(page)).toBeHidden();
  });

  test("palec na treści najpierw przewija, a od góry ciągnie arkusz", async ({ page, browserName, isMobile }) => {
    test.skip(browserName !== "chromium" || !isMobile, "dotyk z protokołu Chrome");
    const c = await page.context().newCDPSession(page);
    const palec = async (od: number, dokad: number) => {
      await c.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 195, y: od }] });
      for (let i = 1; i <= 8; i++) await c.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 195, y: od + ((dokad - od) * i) / 8 }] });
      await c.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    };
    await palec(700, 500);
    await expect.poll(() => page.locator("dialog[open] [data-tresc]").evaluate((e) => e.scrollTop)).toBeGreaterThan(20);
    await expect(arkusz(page)).toBeVisible();
    // Treść po puszczeniu jedzie jeszcze rozpędem.
    const tresc = page.locator("dialog[open] [data-tresc]");
    await expect(async () => {
      await tresc.evaluate((e) => { e.scrollTop = 0; });
      await page.waitForTimeout(300);
      expect(await tresc.evaluate((e) => e.scrollTop)).toBe(0);
    }).toPass();
    await palec(300, 750);
    await expect(arkusz(page)).toBeHidden();
  });
});

test.describe("pasek zakładek", () => {
  const maly = (page: Page) => page.getByRole("navigation", { name: "Zakładki" }).evaluate((e) => e.hasAttribute("data-maly"));

  test("maleje w dół, wraca w górę i dalej ma pola 44 px", async ({ page }) => {
    await page.goto("/restauracja");
    await page.waitForTimeout(300);
    for (const y of [100, 200, 300, 400]) await page.evaluate((v) => window.scrollTo(0, v), y).then(() => page.waitForTimeout(30));
    await expect.poll(() => maly(page)).toBe(true);
    await page.waitForTimeout(450);
    for (const pole of await page.getByRole("navigation", { name: "Zakładki" }).getByRole("link").all())
      expect((await pole.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    for (const y of [385, 370, 350]) await page.evaluate((v) => window.scrollTo(0, v), y).then(() => page.waitForTimeout(30));
    await expect.poll(() => maly(page)).toBe(false);
  });

  test("jeden znacznik staje pod wybraną zakładką", async ({ page }) => {
    await page.goto("/restauracja");
    const pasek = page.getByRole("navigation", { name: "Zakładki" });
    const znacznik = pasek.locator("[data-znacznik]");
    for (const nazwa of ["Milonga", "Południe", "Sklep"]) {
      await pasek.getByRole("link", { name: nazwa }).click();
      await expect(pasek.getByRole("link", { name: nazwa })).toHaveAttribute("aria-current", "page");
      const cel = (await pasek.getByRole("link", { name: nazwa }).boundingBox())!;
      // Przy Południu znacznikiem jest samo koło, więc kropla chowa się pod nim.
      await expect(znacznik).toHaveCSS("opacity", nazwa === "Południe" ? "0" : "1");
      if (nazwa !== "Południe") await expect.poll(async () => {
        const z = (await znacznik.boundingBox())!;
        return Math.abs(z.x + z.width / 2 - cel.x - cel.width / 2);
      }).toBeLessThan(1);
    }
  });
});

test("danie otwiera się ze zdjęcia, a treść wjeżdża na nie jako osobna warstwa", async ({ page }) => {
  await page.goto("/restauracja");
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = ((f: () => Promise<void>) => {
      const p = start(f);
      p.ready.then(() => {
        const ruchy = document.getAnimations().map((a) => (a.effect as KeyframeEffect).pseudoElement ?? "");
        document.documentElement.dataset.ruchy = ruchy.join(" ");
      });
      return p;
    }) as typeof document.startViewTransition;
  });
  await page.getByRole("link", { name: /carbonara/ }).first().click();
  await expect(page.getByRole("heading", { level: 1, name: /carbonara/ })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-ruchy", /group\(wspolny-rysunek\).*new\(tresc-wpisu\)/);
  await expect(page.locator("html")).not.toHaveAttribute("data-ruch", /./);
});

test.describe("spokojny ruch", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nic się nie rusza, a wszystko działa", async ({ page }) => {
    await page.goto("/restauracja");
    await page.waitForTimeout(300);
    for (const y of [150, 300, 450]) await page.evaluate((v) => window.scrollTo(0, v), y).then(() => page.waitForTimeout(40));
    await expect(page.getByRole("navigation", { name: "Zakładki" })).not.toHaveAttribute("data-maly", /.*/);
    await page.getByRole("button", { name: /^Wersja pokazowa/ }).click();
    expect(await przesuniecie(page)).toBe(0);
    await page.keyboard.press("Escape");
    await expect(arkusz(page)).toBeHidden();
    await page.goto("/milonga/karnet");
    await page.getByRole("button", { name: "Odbij wejście" }).click();
    await page.evaluate(() => window.scrollTo(0, 120));
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    expect(await page.locator("[data-plan]").evaluateAll((e) => e.every((x) => getComputedStyle(x).transform === "none"))).toBe(true);
  });
});

test.describe("szkło", () => {
  const jasnosc = (r: number, g: number, b: number) => {
    const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };

  for (const [motyw, colorScheme, kolor] of [["jasnym", "light", [0x1b, 0x1e, 0x1a]], ["ciemnym", "dark", [0xf3, 0xef, 0xe9]]] as const) test(`tekst na nim ma 4,5:1 nad najjaśniejszym i najciemniejszym zdjęciem w motywie ${motyw}`, async ({ page, browserName }) => {
    await page.emulateMedia({ colorScheme });
    test.skip(browserName !== "chromium", "WebKit na Linuksie nie rysuje rozmycia tła");
    const katalog = "public/zdjecia/dania";
    const pliki = await Promise.all(
      readdirSync(katalog).filter((p) => p.endsWith("-480.webp")).map(async (p) => {
        const { channels } = await sharp(readFileSync(`${katalog}/${p}`)).stats();
        return { p, srednia: channels[0].mean + channels[1].mean + channels[2].mean };
      }),
    );
    pliki.sort((a, b) => a.srednia - b.srednia);
    await page.goto("/restauracja/makaron-carbonara");
    await page.waitForTimeout(400);
    for (const { p } of [pliki[0], pliki[pliki.length - 1]]) {
      await page.evaluate((src) => {
        document.querySelector("#podklad")?.remove();
        const d = Object.assign(document.createElement("div"), { id: "podklad" });
        d.style.cssText = `position:fixed;inset:0;z-index:5;background:url(${src}) 0 0 / 200px`;
        document.body.append(d);
        for (const x of document.querySelectorAll<HTMLElement>("nav svg, nav li span, header svg")) x.style.visibility = "hidden";
      }, `/zdjecia/dania/${p}`);
      await page.waitForTimeout(400);
      const pola = [
        ...(await page.locator("nav[aria-label='Zakładki'] li span").all()),
        ...(await page.locator("header button svg").all()),
      ];
      const pismo = jasnosc(kolor[0], kolor[1], kolor[2]);
      for (const pole of pola) {
        const r = (await pole.boundingBox())!;
        const { data, info } = await sharp(await page.screenshot({ clip: r })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        let najgorszy = Infinity;
        for (let i = 0; i < data.length; i += info.channels) {
          const tlo = jasnosc(data[i], data[i + 1], data[i + 2]);
          najgorszy = Math.min(najgorszy, (Math.max(tlo, pismo) + 0.05) / (Math.min(tlo, pismo) + 0.05));
        }
        expect(najgorszy, `${p}, ${JSON.stringify(r)}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  test("bez przezroczystości zostaje pełne tło", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "ustawienia systemu z protokołu Chrome");
    const c = await page.context().newCDPSession(page);
    for (const features of [[{ name: "prefers-reduced-transparency", value: "reduce" }], [{ name: "prefers-contrast", value: "more" }]]) {
      await c.send("Emulation.setEmulatedMedia", { features });
      await page.goto("/restauracja/makaron-carbonara");
      const szkla = await page.locator(".szklo").evaluateAll((e) => e.map((x) => [getComputedStyle(x).backgroundColor, getComputedStyle(x).backdropFilter]));
      expect(szkla.length).toBeGreaterThan(3);
      for (const s of szkla) expect(s).toEqual(["rgb(255, 255, 255)", "none"]);
    }
  });
});

test("gdy zdjęcie się nie wczyta, zostaje spokojne pole ze znakiem", async ({ page }) => {
  await page.route("**/zdjecia/dania/**", (r) => r.abort());
  await page.goto("/restauracja/makaron-carbonara");
  await expect(page.locator("main [data-brak]")).toBeVisible();
  await page.goto("/restauracja");
  await expect(page.locator("main li [data-brak]").first()).toBeVisible();
});
