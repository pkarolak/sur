import { expect, test, type Page } from "@playwright/test";
import { EKRANY, PIERWSZA_SOBOTA, SOBOTY } from "./ekrany";

const tytul = (page: Page, nazwa: string) => expect(page.getByRole("heading", { level: 1, name: nazwa, exact: true })).toBeVisible();
const zakladka = (page: Page, nazwa: string) => page.getByRole("navigation", { name: "Zakładki" }).getByRole("link", { name: nazwa });
const zamknij = (page: Page) => page.getByRole("button", { name: "Zamknij", exact: true }).click();

test("adres główny to strona Południe, a jej karty wracają do niej", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await tytul(page, "Południe");
  await expect(zakladka(page, "Południe")).toHaveAttribute("aria-current", "page");
  const karty = [
    [/^Tytka na/, "Tytka na piątek", /\/sklep\/tytka-na-piatek$/],
    [/^Karnet na/, "Karnet na milongę", /\/milonga\/karnet$/],
    [/^Promocja/, "Drugi słoik za pół ceny", /\/promocja-miesiaca$/],
  ] as const;
  for (const [nazwa, naglowek, adres] of karty) {
    await expect(page.locator("html[data-ruch]")).toHaveCount(0);
    await page.getByRole("main").getByRole("link", { name: nazwa }).click();
    await expect(page).toHaveURL(adres);
    await expect(page.getByRole("heading", { level: 1, name: naglowek })).toBeVisible();
    await expect(zakladka(page, "Południe")).toHaveAttribute("aria-current", "page");
    await zamknij(page);
    await tytul(page, "Południe");
  }
  await page.getByRole("link", { name: "Dziś w karcie" }).click();
  await tytul(page, "Restauracja");
  await expect(zakladka(page, "Restauracja")).toHaveAttribute("aria-current", "page");
});

test("strona Południe zna porę dnia", async ({ page }) => {
  const main = page.getByRole("main");
  for (const [stan, sekcja, dymek] of [
    ["", "Dziś w karcie", 1],
    ["?stan=rano", "Dziś w karcie", 1],
    ["?stan=wieczor", "Jutro w karcie", 0],
    ["?stan=zamkniete", "Dziś zamknięte", 0],
  ] as const) {
    await page.goto(`/${stan}`, { waitUntil: "networkidle" });
    await expect(main.getByRole("link", { name: sekcja })).toBeVisible();
    await expect(main.locator("blockquote")).toHaveCount(dymek);
  }
  await page.goto("/?stan=wieczor", { waitUntil: "networkidle" });
  await main.getByRole("link", { name: "Jutro w karcie" }).click();
  await expect(page.getByRole("heading", { name: "Jutro", exact: true })).toBeInViewport();
});

test("pięć zakładek mieści się przy 360 px, a środkowa stoi na środku", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  const pasek = page.getByRole("navigation", { name: "Zakładki" });
  await expect(pasek.getByRole("link")).toHaveText(["Restauracja", "Sklep", "Południe", "Gospodarstwo", "Milonga"]);
  const pola = await pasek.getByRole("link").evaluateAll((e) =>
    e.map((a) => {
      const [pole, podpis] = [a.getBoundingClientRect(), a.querySelector(":scope > span")!.getBoundingClientRect()];
      return { pole: pole.width, lewo: podpis.left, prawo: podpis.right, srodek: podpis.left + podpis.width / 2 };
    }),
  );
  expect(Math.abs(pola[2].srodek - 180)).toBeLessThan(1);
  const krok = pola[1].srodek - pola[0].srodek;
  for (const [i, p] of pola.entries()) {
    expect(p.pole).toBeGreaterThanOrEqual(44);
    if (!i) continue;
    expect(Math.abs(p.srodek - pola[i - 1].srodek - krok)).toBeLessThan(1);
    expect(p.lewo - pola[i - 1].prawo).toBeGreaterThanOrEqual(4);
  }
});

test("każdy adres otwiera się z bezpośredniego linku, bez błędów w konsoli", async ({ page }) => {
  const bledy: string[] = [];
  page.on("pageerror", (e) => bledy.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && bledy.push(`${page.url()}: ${m.text()}`));
  for (const adres of EKRANY) {
    const odpowiedz = await page.goto(adres);
    expect(odpowiedz?.status(), adres).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByRole("button", { name: /^Wersja pokazowa, / })).toHaveCount(1);
    expect(await page.getByRole("main").innerText(), adres).not.toMatch(/Przykład|Ciekawostk|[Nn]iczego nie zapisuje|!/);
  }
  expect(bledy).toEqual([]);
});

test("nieznany adres prowadzi do właściwej zakładki", async ({ page }) => {
  const odpowiedz = await page.goto("/sklep/nie-ma-takiego");
  expect(odpowiedz?.status()).toBe(404);
  await page.getByRole("link", { name: "Sklep" }).first().click();
  await tytul(page, "Sklep i piekarnia");
});

test("zakładki nie przeładowują strony i pamiętają miejsce", async ({ page }) => {
  await page.goto("/restauracja");
  await page.evaluate(() => Object.assign(window, { taSama: true }));
  await page.evaluate(() => window.scrollTo(0, 500));
  await zakladka(page, "Sklep").click();
  await tytul(page, "Sklep i piekarnia");
  await zakladka(page, "Gospodarstwo").click();
  await tytul(page, "Gospodarstwo");
  await zakladka(page, "Restauracja").click();
  await tytul(page, "Restauracja");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(500);
  expect(await page.evaluate(() => "taSama" in window)).toBe(true);
});

test("karta dnia: 8 pozycji dziś, 7 na jutro i trzy stany z adresu", async ({ page }) => {
  await page.goto("/restauracja");
  await expect(page.locator('[id^="dzis-"]')).toHaveCount(8);
  await expect(page.locator('[id^="jutro-"]')).toHaveCount(0);
  await expect(page.locator("#dzis-zupa-tom-ka")).toContainText(/36\s*zł/);
  await page.goto("/restauracja?stan=wieczor");
  await expect(page.locator('[id^="jutro-"]')).toHaveCount(8);
  await page.goto("/restauracja?stan=rano");
  await expect(page.getByText(/pojawi się około\s12:00/)).toBeVisible();
  await page.goto("/restauracja?stan=zamkniete");
  await expect(page.getByRole("heading", { name: "Dziś zamknięte" })).toBeVisible();
});

test("prowadzący zmienia porę dnia także z arkusza", async ({ page }) => {
  await page.goto("/restauracja");
  await page.getByRole("button", { name: /^Wersja pokazowa/ }).click();
  await page.getByText("Wieczór, jest menu na jutro").click();
  await page.getByRole("button", { name: "Gotowe" }).click();
  await expect(page).toHaveURL(/stan=wieczor/);
  await page.getByRole("button", { name: "Jest już menu na jutro" }).click();
  await expect(page.getByRole("heading", { name: "Jutro", exact: true })).toBeInViewport();
});

test("ścieżka rukoli działa w obie strony", async ({ page }) => {
  await page.goto("/sklep");
  await page.getByRole("link", { name: "Rukola" }).click();
  await tytul(page, "Rukola");
  await expect(page.getByText("brak", { exact: true })).toBeVisible();
  await expect(page.getByText("Najbliższy zbiór")).toBeVisible();
  await page.getByRole("link", { name: /^Rukola/ }).click();
  await expect(page).toHaveURL(/\/gospodarstwo\/rukola$/);
  await expect(page.getByText("4 skrzynki")).toBeVisible();
  await page.getByRole("link", { name: /Sałatka z\srukolą/ }).click();
  await expect(page.getByText("Fabri, kuchnia Południa")).toBeVisible();
  await page.getByRole("link", { name: /^W\ssklepie/ }).click();
  await expect(page).toHaveURL(/\/sklep\/rukola-peczek$/);
  for (const adres of [/przepisy\/salatka-z-rukola$/, /gospodarstwo\/rukola$/, /sklep\/rukola-peczek$/, /\/sklep$/]) {
    await zamknij(page);
    await expect(page).toHaveURL(adres);
  }
});

test("ścieżka sałaty działa w obie strony", async ({ page }) => {
  await page.goto("/restauracja");
  await page.locator("#dzis-dorsz-w-pesto").getByRole("link").click();
  await page.getByRole("main").getByRole("link", { name: /^Sałata/ }).click();
  await tytul(page, "Sałata");
  await page.getByRole("link", { name: /Sałata.*dostępna/ }).click();
  await expect(page).toHaveURL(/\/sklep\/salata-glowka$/);
  await zamknij(page);
  await tytul(page, "Sałata");
  await zamknij(page);
  await expect(page).toHaveURL(/\/dorsz-w-pesto$/);
  await zamknij(page);
  await tytul(page, "Restauracja");
});

test("Tytka na piątek potwierdza na niby i o nic nie pyta", async ({ page }) => {
  await page.goto("/sklep/tytka-na-piatek");
  await expect(page.getByText("Propozycja", { exact: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Odłóż dla mnie" }).click();
  await expect(page.getByRole("status").filter({ hasText: /Odłożone na imię Ola/ })).toBeVisible();
  await expect(page.getByText("Wersja pokazowa, niczego nie kupujesz")).toHaveCount(1);
  await expect(page.locator("main input")).toHaveCount(0);
});

test("milonga: osiem sobót po 25 zł, w każdej najwyżej jeden DJ", async ({ page }) => {
  await page.goto("/milonga");
  const wieczory = page.getByRole("listitem").filter({ hasText: /25\szł\s*19:00/ });
  await expect(wieczory).toHaveCount(8);
  await expect(wieczory.filter({ has: page.getByRole("link") })).toHaveCount(8);
  await expect(wieczory.filter({ has: page.getByRole("button", { name: /^Ulubione: DJ / }) })).toHaveCount(7);
  await expect(wieczory.filter({ hasText: /DJ.a podamy\swkrótce/ })).toHaveCount(1);
  for (const data of SOBOTY) {
    await page.goto(`/milonga/${data}`);
    await expect(page.getByRole("heading", { level: 3, name: /^DJ / }), data).toHaveCount(data === SOBOTY.at(-1) ? 0 : 1);
  }
  await page.goto("/milonga");
  await page.getByRole("link", { name: /Karnet na/ }).click();
  await tytul(page, "Karnet na milongę");
});

test("godziny kuchni: jeden ciągły zakres, tydzień po dotknięciu", async ({ page }) => {
  for (const adres of ["/restauracja", "/sklep", "/gospodarstwo", "/milonga"]) {
    await page.goto(adres);
    const kuchnia = page.getByRole("button", { name: /^Kuchnia dziś/ });
    await expect(kuchnia).toContainText(/12:15–\d\d:\d\d$/);
    await kuchnia.click();
    await expect(page.getByText("piątek, do potwierdzenia")).toBeVisible();
  }
});

test("karnet: każde wejście wypełnia pole i dokłada coś na obrazku", async ({ page }) => {
  await page.goto("/milonga/karnet");
  const odbij = page.getByRole("button", { name: "Odbij wejście" });
  const pola = page.locator("[data-odbite]");
  const naObrazku = page.locator("main svg [data-jest]");
  const warstwy = [1, 2, 3, 4, 6];
  await expect(page.getByText(/^110\szł/)).toBeVisible();
  await expect(page.getByText("od pierwszego wejścia")).toBeVisible();
  await expect(page.getByText(/Zostało 5 z\s5 wejść/)).toBeVisible();

  for (let i = 1; i <= 5; i++) {
    await odbij.click();
    await expect(page.getByText(new RegExp(`Zostało ${5 - i} z\\s5 wejść`))).toBeVisible();
    await expect(pola).toHaveCount(i);
    await expect(naObrazku).toHaveCount(warstwy[i - 1]);
  }
  await expect(page.getByRole("button", { name: "Wszystkie wejścia odbite" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Od nowa" })).toBeFocused();

  await page.reload();
  await expect(page.getByText(/Zostało 5 z\s5 wejść/)).toBeVisible();
  await expect(pola).toHaveCount(0);
});

test("karnet: pola nie nachodzą na obrazek, a na niskim ekranie wszystko widać naraz", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/milonga/karnet");
  const przycisk = page.getByRole("button", { name: "Odbij wejście" });
  await przycisk.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  const obraz = (await page.locator("main svg").first().locator("xpath=..").boundingBox())!;
  const pola = (await page.locator("main ol").boundingBox())!;
  const dol = (await przycisk.boundingBox())!;
  const pasek = (await page.getByRole("navigation", { name: "Zakładki" }).locator("ul").boundingBox())!;
  expect(obraz.y).toBe(0);
  expect(pola.y).toBeGreaterThanOrEqual(obraz.y + obraz.height);
  expect(dol.y + dol.height).toBeLessThanOrEqual(pasek.y);
});

test("ulubione czterech typów i tryb maili zostają po odświeżeniu", async ({ page }) => {
  await page.goto("/ulubione");
  await expect(page.getByText("Jeszcze nic tu nie ma")).toBeVisible();
  for (const [adres, nazwa] of [
    ["/restauracja", "Ulubione: Ciasto orzechowo-migdałowe ze śliwkami"],
    ["/sklep", "Ulubione: Chleb południowy"],
    ["/gospodarstwo", "Ulubione: Rukola"],
    [`/milonga/${PIERWSZA_SOBOTA}`, "Ulubione: DJ M&M's"],
  ]) {
    await page.goto(adres);
    await page.getByRole("button", { name: nazwa }).click();
    await expect(page).toHaveURL(new RegExp(`${adres}$`));
  }
  await page.goto("/ulubione");
  await page.getByText("Mail, gdy wraca").click();
  await page.reload();
  for (const stan of [/^dziś i\sjutro$/, /^bochenek$/, /^rośnie, zbiór/, /^gra /]) await expect(page.getByText(stan)).toBeVisible();
  await expect(page.getByRole("radio", { name: "Mail, gdy wraca" })).toBeChecked();

  await page.getByRole("button", { name: "Ulubione: Rukola" }).click();
  await expect(page.getByRole("link", { name: "Rukola" })).toHaveCount(0);
  await page.getByRole("button", { name: "Cofnij" }).click();
  await expect(page.getByRole("link", { name: "Rukola" })).toBeVisible();
  await expect(page.locator('input[type="email"]')).toHaveCount(0);
});

test("nieznane danie z zapisu nie psuje Ulubionych", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"danie","id":"stare"},{"typ":"danie","id":"ciasto-ze-sliwkami"}]'));
  await page.goto("/ulubione");
  await expect(page.getByRole("link", { name: /^Ciasto orzechowo-migdałowe/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Ulubione: / })).toHaveCount(1);
  await expect(page.getByText("stare")).toHaveCount(0);
});

test("serduszko przy DJ-u, którego już nie ma, nie psuje Ulubionych", async ({ page }) => {
  await page.goto("/ulubione");
  await page.evaluate(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"dj","id":"mila"},{"typ":"dj","id":"olek"}]'));
  await page.reload();
  await expect(page.getByText("Jeszcze nic tu nie ma")).toBeVisible();
  // Serce w nagłówku jest puste także po wczytaniu zapisu, czyli po ożywieniu strony.
  const serce = page.getByRole("link", { name: "Ulubione", exact: true }).locator("path");
  await page.goto("/restauracja", { waitUntil: "networkidle" });
  const zeStarymZapisem = await serce.getAttribute("d");
  await page.evaluate(() => localStorage.removeItem("poludnie.ulubione.v1"));
  await page.reload({ waitUntil: "networkidle" });
  await expect(serce).toHaveAttribute("d", zeStarymZapisem!);
  await page.goto(`/milonga/${PIERWSZA_SOBOTA}`);
  await page.getByRole("button", { name: "Ulubione: DJ M&M's" }).click();
  await page.goto("/ulubione");
  await expect(page.getByRole("button", { name: /^Ulubione: / })).toHaveCount(1);
  await expect(page.getByRole("link", { name: "DJ M&M's", exact: true })).toBeVisible();
});

test("M&M's ma ten sam zapis na liście, w mailu i na stronie zespołu", async ({ page }) => {
  for (const adres of ["/milonga", `/milonga/${PIERWSZA_SOBOTA}`, "/ulubione/przykladowy-mail", "/zespol"]) {
    await page.goto(adres);
    await expect(page.getByRole("main"), adres).toContainText("M&M's");
  }
});

test("strona dla zespołu nie jest podlinkowana z ekranów gościa", async ({ page }) => {
  for (const adres of EKRANY.filter((e) => e !== "/zespol")) {
    await page.goto(adres);
    await expect(page.locator('a[href^="/zespol"]')).toHaveCount(0);
  }
  await page.goto("/zespol");
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(6);
  await expect(page.locator("main button:visible")).toHaveText([/^Wersja pokazowa, /]);
  await expect(page.locator("main input:visible")).toHaveCount(0);
});

test("przejścia: wspólny rysunek rośnie, a powrót i zakładki działają także bez View Transitions", async ({ page }) => {
  await page.addInitScript(() => {
    const oryginal = document.startViewTransition?.bind(document);
    const nazwy: string[] = [];
    Object.assign(window, { nazwy });
    if (oryginal)
      document.startViewTransition = ((f: () => Promise<void>) => {
        const p = oryginal(f);
        p.ready.then(() => nazwy.push(...document.getAnimations().map((a) => (a.effect as KeyframeEffect).pseudoElement ?? "")), () => {});
        return p;
      }) as typeof document.startViewTransition;
  });
  await page.goto("/sklep");
  await page.getByRole("link", { name: "Cynamonki" }).click();
  await tytul(page, "Cynamonki");
  await expect.poll(() => page.evaluate(() => (window as unknown as { nazwy: string[] }).nazwy.join())).toContain("group(wspolny-rysunek)");
  await zamknij(page);
  await tytul(page, "Sklep i piekarnia");

  await page.addInitScript(() => Object.defineProperty(Document.prototype, "startViewTransition", { value: undefined, configurable: true }));
  await page.addInitScript(() => delete (Document.prototype as { startViewTransition?: unknown }).startViewTransition);
  await page.addInitScript(() => delete (document as { startViewTransition?: unknown }).startViewTransition);
  await page.goto("/sklep");
  expect(await page.evaluate(() => "startViewTransition" in document)).toBe(false);
  await page.getByRole("link", { name: "Cynamonki" }).click();
  await tytul(page, "Cynamonki");
  await zamknij(page);
  await tytul(page, "Sklep i piekarnia");
  await zakladka(page, "Milonga").click();
  await tytul(page, "Milonga");
});

test("powrót oddaje miejsce na liście", async ({ page }) => {
  await page.goto("/sklep", { waitUntil: "networkidle" });
  const hummus = page.getByRole("link", { name: "Hummus" });
  await hummus.scrollIntoViewIfNeeded();
  const przed = await page.evaluate(() => window.scrollY);
  await hummus.click();
  await tytul(page, "Hummus");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await zamknij(page);
  await tytul(page, "Sklep i piekarnia");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(przed);
});

test("danie: wiersz otwiera stronę, zdjęcie rośnie, a zamknięcie oddaje miejsce", async ({ page }) => {
  await page.goto("/restauracja", { waitUntil: "networkidle" });
  const wiersz = page.locator("#dzis-makaron-carbonara");
  await wiersz.scrollIntoViewIfNeeded();
  const przed = await page.evaluate(() => window.scrollY);
  // Dotknięcie obok nazwy, na miniaturze, też otwiera danie.
  const miniatura = (await wiersz.locator("img").boundingBox())!;
  await page.mouse.click(miniatura.x + 20, miniatura.y + 20);
  await expect(page).toHaveURL(/\/restauracja\/makaron-carbonara$/);
  await expect(page.getByRole("img", { name: /^Makaron z boczkiem/ })).toBeVisible();
  await expect(page.getByText(/^42\szł/)).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(["Skład", "Alergeny", "W karcie"]);
  await zamknij(page);
  await tytul(page, "Restauracja");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(przed);
});

test("danie: dwie wielkości, uprawy i sama lista alergenów, bez zastrzeżeń", async ({ page }) => {
  await page.goto("/restauracja/zupa-tom-ka");
  await expect(page.getByRole("main")).toContainText(/22\szł350\sml 36\szł550\sml/);
  await page.goto("/restauracja/dorsz-w-pesto");
  await page.getByRole("main").getByRole("link", { name: /^Sałata/ }).click();
  await expect(page).toHaveURL(/\/gospodarstwo\/salata$/);
  const ZASTRZEZENIA = /zapytaj w\skuchni|niepełn|nie potwierdził|może się zmienić|poglądowe|brakuje|nie zawiera|bez (glutenu|laktozy|orzechów)|wolne od/i;
  for (const adres of EKRANY) {
    await page.goto(adres);
    const tresc = page.getByRole("main");
    expect(await tresc.innerText(), adres).not.toMatch(ZASTRZEZENIA);
    if (adres.startsWith("/restauracja/"))
      await expect(tresc.locator("section").filter({ has: page.getByRole("heading", { name: "Alergeny" }) }).getByRole("listitem").first(), adres).toBeVisible();
  }
});

test("danie z bezpośredniego linku wraca do Restauracji, a z Ulubionych do Ulubionych", async ({ page }) => {
  await page.goto("/restauracja/knedle-ze-sliwkami");
  await zamknij(page);
  await tytul(page, "Restauracja");
  await page.evaluate(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"danie","id":"makaron-carbonara"}]'));
  await page.goto("/ulubione");
  await expect(page.getByRole("main").locator("img")).toHaveCount(1);
  await page.getByRole("link", { name: /carbonara/ }).click();
  await expect(page).toHaveURL(/\/restauracja\/makaron-carbonara$/);
  await zamknij(page);
  await tytul(page, "Ulubione");
});

test("miniatury dań są kwadratowe i jednakowe na każdej liście", async ({ page }) => {
  const sprawdz = async (adres: string) => {
    await page.goto(adres, { waitUntil: "networkidle" });
    const miniatury = page.locator('main img[data-wspolny^="danie-"]');
    await expect(miniatury.first()).toBeVisible();
    for (const m of await miniatury.all()) {
      const { width, height } = (await m.boundingBox())!;
      expect([width, height]).toEqual([72, 72]);
    }
  };
  await sprawdz("/restauracja");
  await sprawdz("/restauracja?stan=wieczor");
  await sprawdz("/gospodarstwo/salata");
  await page.evaluate(() => localStorage.setItem("poludnie.ulubione.v1", '[{"typ":"danie","id":"kao-pad"},{"typ":"danie","id":"ryba-tom-yum"}]'));
  await sprawdz("/ulubione");
});

test("logo po przewinięciu jest na pasku całej szerokości i nie przesuwa treści", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  const wysokosc = () => page.evaluate(() => document.documentElement.scrollHeight);
  const przed = await wysokosc();
  const male = page.locator("header img");
  await expect(male).toBeHidden();
  await page.evaluate(() => scrollTo(0, 400));
  await expect(male).toBeVisible();
  await expect.poll(async () => Math.round((await male.boundingBox())!.height)).toBe(64);
  expect((await male.locator("..").boundingBox())!).toMatchObject({ x: 0, y: 0, width: 390 });
  expect(await wysokosc()).toBe(przed);
});

test("powitanie jest wiadomością z jednym podpisem i mieści długi tekst", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  const wiadomosc = page.getByRole("figure", { name: "Kamila" });
  await expect(wiadomosc).toBeVisible();
  await expect(wiadomosc.getByText("Kamila")).toHaveCount(1);
  await expect(wiadomosc.getByRole("blockquote")).toHaveText(/Ale zobaczymy\.$/);
  await expect(wiadomosc.getByText("Ściskam Was", { exact: true })).toBeVisible();
  await wiadomosc.getByRole("blockquote").evaluate((e) => {
    document.documentElement.style.fontSize = "200%";
    e.textContent = `${e.textContent} ${"bardzodlugieslowo".repeat(6)} `.repeat(4);
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("menu nie pokazuje składu, a etykiety są takie same na każdym ekranie", async ({ page }) => {
  const wyglad = async (adres: string, tekst: string) => {
    await page.goto(adres, { waitUntil: "networkidle" });
    const etykieta = page.getByRole("main").getByRole("listitem").filter({ hasText: new RegExp(`^${tekst}$`) }).first();
    await expect(etykieta).toBeVisible();
    await expect(etykieta.locator("svg")).toHaveCount(tekst === "JARSKIE" ? 1 : 0);
    return etykieta.evaluate((e) => {
      const { backgroundColor, color, font, padding, height } = getComputedStyle(e);
      return { backgroundColor, color, font, padding, height };
    });
  };
  await page.goto("/restauracja?stan=wieczor");
  await expect(page.getByRole("heading", { name: "Knedle ze śliwkami" })).toBeVisible();
  await expect(page.getByRole("main")).not.toContainText(/redukcja cynamonowa|boczek|mozzarella/);
  await page.evaluate(() =>
    localStorage.setItem("poludnie.ulubione.v1", JSON.stringify(["makaron-carbonara", "dorsz-w-pesto", "placki-ziemniaczane"].map((id) => ({ typ: "danie", id })))),
  );
  for (const [id, tekst] of [["makaron-carbonara", "LIMIT"], ["placki-ziemniaczane", "JARSKIE"]]) {
    const wMenu = await wyglad("/restauracja", tekst);
    expect(await wyglad(`/restauracja/${id}`, tekst)).toEqual(wMenu);
    expect(await wyglad("/ulubione", tekst)).toEqual(wMenu);
  }
});

const WSZYSTKIE_DANIA = EKRANY.filter((e) => e.startsWith("/restauracja/")).map((e) => e.split("/")[2]);

/** Obraz w wierszu oferty. Karta wyróżniona nie ma serca, więc tu nie wpada. */
const WIERSZE = "main [data-wspolny]:has(~ button)";

/** Położenie pól w każdym wierszu dania i produktu, liczone od góry wiersza. */
const siatkaWierszy = (page: Page) =>
  page.locator(WIERSZE).evaluateAll((zdjecia) =>
    zdjecia.map((zdjecie) => {
      const wiersz = zdjecie.parentElement!;
      const pole = (e: Element) => e.getBoundingClientRect();
      const [nazwa, cena] = [wiersz.querySelector("a")!.parentElement!, [...wiersz.querySelectorAll("p")].find((p) => /^\d+\szł$/.test(p.textContent!))!];
      const zakres = document.createRange();
      zakres.selectNodeContents(cena);
      const serce = pole(wiersz.querySelector("button")!);
      const znak = pole(wiersz.querySelector("button svg")!);
      const r = Math.round;
      return {
        nazwa: nazwa.textContent!,
        linie: r(pole(nazwa).height / parseFloat(getComputedStyle(nazwa).lineHeight)),
        obraz: [r(pole(zdjecie).width), r(pole(zdjecie).height)].join(),
        wysokosc: r(pole(wiersz).height),
        cenaPrawy: r(zakres.getBoundingClientRect().right),
        cenaGora: r(pole(cena).top - pole(wiersz).top),
        serceX: r(serce.x),
        serceY: r(serce.y - pole(wiersz).top),
        dotyk: [r(serce.width), r(serce.height)],
        odstepSercaOdCeny: Math.abs(znak.right - zakres.getBoundingClientRect().right),
      };
    }),
  );

const PRODUKTY = ["chleb-poludniowy", "cynamonki", "chachalki", "rukola-peczek", "tytka-z-pola", "hummus"];
const wszystkieUlubione = (page: Page) =>
  page.evaluate(
    ([dania, produkty]) => localStorage.setItem("poludnie.ulubione.v1", JSON.stringify([...dania.map((id) => ({ typ: "danie", id })), ...produkty.map((id) => ({ typ: "produkt", id }))])),
    [WSZYSTKIE_DANIA, PRODUKTY],
  );

test("wiersze dań i produktów: cena i serce w jednej linii, równe wysokości i najwyżej dwie linie nazwy", async ({ page }) => {
  await page.goto("/sklep", { waitUntil: "networkidle" });
  await wszystkieUlubione(page);
  for (const width of [360, 375, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const wiersze = [];
    for (const [adres, ile] of [["/restauracja?stan=wieczor", 16], ["/sklep?stan=wieczor", 15], ["/ulubione", WSZYSTKIE_DANIA.length + PRODUKTY.length]] as const) {
      await page.goto(adres, { waitUntil: "networkidle" });
      await expect(page.locator(WIERSZE)).toHaveCount(ile);
      wiersze.push(...(await siatkaWierszy(page)));
    }
    expect(wiersze.filter((w) => w.linie > 2).map((w) => w.nazwa), `${width}`).toEqual([]);
    for (const pole of ["obraz", "wysokosc", "cenaPrawy", "cenaGora", "serceX", "serceY"] as const)
      expect([...new Set(wiersze.map((w) => w[pole]))], `${pole} przy ${width}`).toHaveLength(1);
    for (const w of wiersze) {
      expect(w.dotyk[0], w.nazwa).toBeGreaterThanOrEqual(44);
      expect(w.dotyk[1], w.nazwa).toBeGreaterThanOrEqual(44);
      expect(w.odstepSercaOdCeny, w.nazwa).toBeLessThanOrEqual(3);
    }
  }
});

test("wiersze dań: większy tekst i dwie etykiety nie ruszają ceny ani serca", async ({ page }) => {
  for (const [width, tekst] of [[320, "106.25%"], [390, "140%"], [390, "212%"]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/restauracja?stan=wieczor", { waitUntil: "networkidle" });
    await expect(page.locator("#jutro")).toBeVisible();
    await page.locator("#dzis-placki-ziemniaczane ul").evaluate((e, rozmiar) => {
      document.documentElement.style.fontSize = rozmiar;
      e.prepend(document.querySelector("#dzis-makaron-carbonara ul li")!.cloneNode(true));
    }, tekst);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const wiersze = await siatkaWierszy(page);
    for (const pole of ["cenaPrawy", "cenaGora", "serceX"] as const)
      expect([...new Set(wiersze.map((w) => w[pole]))], `${pole} przy ${width}, ${tekst}`).toHaveLength(1);
  }
});

test("cena i pierwsza linia nazwy stoją na jednej linii pisma, także przy dużym tekście", async ({ page }) => {
  await page.goto("/sklep", { waitUntil: "networkidle" });
  await wszystkieUlubione(page);
  for (const adres of ["/restauracja?stan=wieczor", "/ulubione"]) {
    await page.goto(adres, { waitUntil: "networkidle" });
    await expect(page.locator('main img[data-wspolny^="danie-"]').nth(13)).toBeAttached();
    for (const width of [320, 360, 375, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const tekst of [100, 125, 150, 200]) {
        const roznice = await page.locator('main img[data-wspolny^="danie-"]').evaluateAll((zdjecia, tekst) => {
          document.documentElement.style.fontSize = `${1.0625 * tekst}%`;
          // Pusty element w wierszu tekstu stoi dolną krawędzią na linii pisma.
          const liniaPisma = (e: Element) => {
            const znacznik = document.createElement("span");
            znacznik.style.cssText = "display:inline-block;width:0;height:0";
            e.prepend(znacznik);
            const y = znacznik.getBoundingClientRect().bottom;
            znacznik.remove();
            return y;
          };
          return zdjecia.map((zdjecie) => {
            const wiersz = zdjecie.parentElement!;
            const cena = [...wiersz.querySelectorAll("p")].find((p) => /^\d+\szł$/.test(p.textContent!))!;
            return Math.abs(liniaPisma(cena) - liniaPisma(wiersz.querySelector("a")!));
          });
        }, tekst);
        expect(Math.max(...roznice), `${adres}, ${width} px, tekst ${tekst}%`).toBeLessThan(0.1);
      }
    }
  }
});

test("listy dań pokazują cenę pełnej porcji, a wielkości i uprawy są na stronie dania", async ({ page }) => {
  await page.goto("/sklep", { waitUntil: "networkidle" });
  await wszystkieUlubione(page);
  for (const adres of ["/restauracja?stan=wieczor", "/ulubione"]) {
    await page.goto(adres);
    const tomKa = page.getByRole("listitem").filter({ has: page.getByRole("link", { name: /^Zupa tom.ka/ }) });
    await expect(tomKa).toContainText(/36\szł/);
    await expect(tomKa).not.toContainText(/22\szł/);
    await expect(page.getByRole("main")).not.toContainText(/\d\sml|z upraw/);
  }
  for (const id of ["kao-pad", "dorsz-w-pesto", "placki-ziemniaczane"]) {
    await page.goto(`/restauracja/${id}`);
    await expect(page.getByRole("heading", { name: "Z naszych upraw" }), id).toBeVisible();
  }
});

test("krótka nazwa jest tylko na liście, a strona dania ma pełną", async ({ page }) => {
  await page.goto("/restauracja?stan=wieczor");
  await page.getByRole("link", { name: /^Makaron kastylijski z\spolędwiczką$/ }).click();
  await tytul(page, "Nasz makaron kastylijski z polędwiczką wieprzową");
});

test("LIMIT stoi przy daniu raz", async ({ page }) => {
  for (const id of ["makaron-carbonara", "dorsz-w-pesto", "knedle-ze-sliwkami"]) {
    await page.goto(`/restauracja/${id}`);
    await expect(page.getByRole("main").getByText("LIMIT", { exact: true })).toHaveCount(1);
    await expect(page.getByRole("main")).not.toContainText(/ostatnie porcje|mała liczba porcji/i);
  }
  await page.goto("/restauracja?stan=wieczor", { waitUntil: "networkidle" });
  await expect(page.locator("#jutro")).toBeVisible();
  const limity = await page.getByRole("main").getByText("LIMIT", { exact: true }).evaluateAll((e) => e.map((x) => x.closest("li[id]")!.id));
  expect(limity).toEqual(["dzis-makaron-carbonara", "dzis-dorsz-w-pesto", "jutro-knedle-ze-sliwkami"]);
});

test("sklep: pod nazwą stoi jedna rzecz, a brak nie zabiera ceny", async ({ page }) => {
  await page.goto("/sklep?stan=wieczor", { waitUntil: "networkidle" });
  const wiersz = (sekcja: string, nazwa: string) =>
    page.locator("section").filter({ has: page.getByRole("heading", { name: sekcja }) }).getByRole("listitem").filter({ has: page.getByRole("link", { name: nazwa }) }).first();
  for (const [sekcja, nazwa, tekst] of [
    ["Dziś z pieca", "Cynamonki", /^Cynamonki\s*LIMIT\s*14\szł$/],
    ["Dziś z pieca", "Chachałki", /^Chachałki\s*brak\s*9\szł$/],
    ["Dziś z pieca", "Fokaccia", /^Fokaccia\s*od\s10:00\s*16\szł$/],
    ["Jutro z pieca", "Chachałki", /^Chachałki\s*od\s9:00\s*9\szł$/],
    ["Z gospodarstwa", "Rukola", /^Rukola\s*brak\s*7\szł$/],
  ] as const)
    await expect(wiersz(sekcja, nazwa), `${sekcja}: ${nazwa}`).toHaveText(tekst);
  await page.goto("/sklep/cynamonki");
  await expect(page.getByRole("main")).toContainText(/LIMIT.*14\szł/);
});
