import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sprawdzZbior } from "@/dane/sprawdzian";
import { pelnaPorcja, utworzWarstwe } from "@/dane/warstwa";
import { zbiorPrzykladowy } from "@/dane/przyklady";
import type { Zbior } from "@/dane/typy";

const WTOREK = "2027-01-05";
const warstwa = (zmiany: Partial<Zbior> = {}, dzien = WTOREK) =>
  utworzWarstwe({ ...zbiorPrzykladowy, ...zmiany }, dzien);
const pozycje = (k: ReturnType<ReturnType<typeof warstwa>["pobierzKarte"]>) => k!.grupy.flatMap((g) => g.pozycje);

describe("sprawdzian danych", () => {
  it("dane pokazu są spójne", () => expect(sprawdzZbior(zbiorPrzykladowy)).toEqual([]));

  it("wykrywa zerwane powiązanie i autora bez zakresu", () => {
    const bledy = sprawdzZbior({
      ...zbiorPrzykladowy,
      uprawy: [{ id: "x", autor: "szymi", roslina: "nie-ma", stan: "rosnie" }],
    });
    expect(bledy).toHaveLength(2);
  });
});

describe("strona Południe", () => {
  it("powitanie bierze imię i awatar od swojego autora", () => {
    const emka = zbiorPrzykladowy.osoby.find((o) => o.id === "emka")!;
    const powitania = zbiorPrzykladowy.powitania.map((p) => ({ ...p, autor: "emka" }));
    expect(warstwa({ powitania }).pobierzPowitanie()?.autor).toEqual(emka);
    for (const { imie, zdjecie } of zbiorPrzykladowy.osoby)
      if (zdjecie) expect(existsSync(`public/zdjecia/osoby/${zdjecie}.webp`), imie).toBe(true);
  });

  it("godzina w powitaniu zgadza się z godzinami kuchni w każdy dzień tygodnia", () => {
    for (const dzien of ["2027-01-05", "2027-01-06", "2027-01-09", "2027-01-10"]) {
      const godziny = warstwa({}, dzien).godzinyDnia("kuchnia", dzien);
      if (!godziny || godziny.zamkniete) throw new Error("kuchnia zamknięta");
      const { tresc } = warstwa({}, dzien).pobierzPowitanie()!;
      expect(tresc).toContain(`że do ${godziny.przedzialy.at(-1)!.do}.`);
      expect(tresc).not.toMatch(/[{}]/);
    }
  });

  it("obrazek mema jest w repozytorium", () => {
    for (const { obraz } of zbiorPrzykladowy.memy)
      for (const szerokosc of [640, 1024]) expect(existsSync(`public/zdjecia/memy/${obraz.plik}-${szerokosc}.webp`), obraz.plik).toBe(true);
  });

  it("mem zostaje do następnego, a promocja kończy się z miesiącem", () => {
    const memy = zbiorPrzykladowy.memy.map((m) => ({ ...m, data: { za: -3 } }));
    expect(warstwa({ memy }).pobierzMemy()[0].data).toBe("2027-01-02");
    const promocje = zbiorPrzykladowy.promocje.map((p) => ({ ...p, data: { data: "2027-01-10" } }));
    expect(warstwa({ promocje }, "2027-01-31").pobierzPromocje()).toMatchObject({ cena: 36, cenaOsobno: 48, doDnia: "2027-01-31" });
    expect(warstwa({ promocje }, "2027-02-01").pobierzPromocje()).toBeNull();
  });
});

describe("karta dnia", () => {
  it("ma 8 pozycji dziś i 7 jutro", () => {
    expect(pozycje(warstwa().pobierzKarte("dzis"))).toHaveLength(8);
    expect(pozycje(warstwa().pobierzKarte("jutro"))).toHaveLength(8);
  });


  it("dopisek o uprawach pojawia się tylko, gdy roślina jest w daniu i na liście dnia", () => {
    const zDopiskiem = (k: "dzis" | "jutro") =>
      pozycje(warstwa().pobierzKarte(k)).filter((p) => p.zUpraw.length).map((p) => p.danie.id);
    expect(zDopiskiem("dzis")).toEqual(["kao-pad", "dorsz-w-pesto", "placki-ziemniaczane"]);
    expect(zDopiskiem("jutro")).toEqual(["kao-pad"]);
  });

  it("nie pokazuje pozycji zamienionej, a wyprzedaną zostawia", () => {
    const [dzis, jutro] = zbiorPrzykladowy.karty;
    const zmieniona = {
      ...dzis,
      pozycje: dzis.pozycje.map((p, i) => ({ ...p, stan: i === 0 ? ("zamienione" as const) : i === 1 ? ("wyprzedane" as const) : p.stan })),
    };
    const wynik = pozycje(warstwa({ karty: [zmieniona, jutro] }).pobierzKarte("dzis"));
    expect(wynik).toHaveLength(7);
    expect(wynik[0].stan).toBe("wyprzedane");
  });

  it("nie pokazuje szkicu", () => {
    const karty = zbiorPrzykladowy.karty.map((k) => ({ ...k, stan: "szkic" as const }));
    expect(warstwa({ karty }).pobierzKarte("dzis")).toBeNull();
  });

  it("w trybie „ten sam dzień” nie ma jutra", () => {
    const ustawienia = zbiorPrzykladowy.ustawienia.map((u) => ({ ...u, tryb: "ten-sam-dzien" as const }));
    const w = warstwa({ ustawienia });
    expect(w.pobierzKarte("jutro")).toBeNull();
    expect(w.pobierzWypieki("jutro")).toBeNull();
    expect(w.stanUlubionego("danie", "knedle-ze-sliwkami")).toMatchObject({ stan: "nie ma w karcie", jest: false });
  });
});

describe("dania", () => {
  const ZNANE = warstwa().pobierzDania();

  it("każde danie ma zdjęcie w trzech rozmiarach", () => {
    for (const { id, zdjecie } of ZNANE)
      for (const szerokosc of [320, 480, 960])
        expect(existsSync(`public/zdjecia/dania/${zdjecie?.plik}-${szerokosc}.webp`), id).toBe(true);
  });

  it("każde danie ma cenę i jest w karcie na dziś albo na jutro", () => {
    for (const { id, cena } of ZNANE) {
      const widok = warstwa().pobierzDanie(id)!;
      expect((widok.dzis ?? widok.jutro)?.cena, id).toBe(cena);
      expect(cena, id).toBeGreaterThan(0);
    }
  });

  it("cena na liście to cena największej porcji, niezależnie od kolejności", () => {
    const tomKa = warstwa().pobierzDanie("zupa-tom-ka")!;
    for (const cennik of [tomKa.danie, tomKa.dzis!]) {
      expect([cennik.cena, cennik.druga?.cena]).toEqual([22, 36]);
      expect(pelnaPorcja(cennik)).toEqual({ wielkosc: "550 ml", cena: 36 });
    }
    expect(pelnaPorcja({ cena: 36, wielkosc: "1000 ml", druga: { cena: 22, wielkosc: "350 ml" } })?.cena).toBe(36);
    expect(pelnaPorcja({ cena: 42 })?.cena).toBe(42);
    expect(pelnaPorcja({})).toBeUndefined();
  });

  it("krótka nazwa na listę ma tylko słowa z pełnej, a wielkości porcji są w ml", () => {
    const [pierwsze, drugie, ...reszta] = zbiorPrzykladowy.dania;
    const dania = [
      { ...pierwsze, nazwaNaLiscie: "Zupa dnia" },
      { ...drugie, cena: 20, wielkosc: "mała", druga: { cena: 30, wielkosc: "duża" } },
      ...reszta,
    ];
    expect(sprawdzZbior({ ...zbiorPrzykladowy, dania })).toHaveLength(2);
  });

  it("poglądowe zdjęcia mają tylko obie zupy", () => {
    expect(ZNANE.filter((d) => d.zdjecie?.zrodlo === "pogladowe").map((d) => d.id)).toEqual(["zupa-tom-ka", "harira"]);
  });

  it("każde danie ma składniki i alergeny, a puste listy są błędem", () => {
    for (const { id } of ZNANE) expect(warstwa().pobierzDanie(id)!.alergeny.length, id).toBeGreaterThan(0);
    for (const id of ["kao-pad", "ciasto-ze-sliwkami"])
      expect(warstwa().pobierzDanie(id)?.alergeny).toEqual(expect.arrayContaining(["orzechy", "orzeszki ziemne"]));
    const [pierwsze, drugie, ...reszta] = zbiorPrzykladowy.dania;
    expect(sprawdzZbior({ ...zbiorPrzykladowy, dania: [{ ...pierwsze, alergeny: [] }, { ...drugie, skladniki: [] }, ...reszta] })).toHaveLength(2);
  });
});

describe("godziny", () => {
  it("przerwa wycina fragment dnia", () => {
    expect(warstwa().godzinyDnia("kuchnia", WTOREK)).toMatchObject({
      przedzialy: [{ od: "12:15", do: "15:00" }, { od: "18:00", do: "20:00" }],
    });
  });

  it("wyjątek świąteczny zastępuje godziny tygodniowe", () => {
    expect(warstwa().godzinyDnia("kuchnia", "2027-01-06")).toMatchObject({
      przedzialy: [{ od: "12:15", do: "19:30" }],
      powod: "Trzech Króli",
    });
  });

  it("4 stycznia sklep jest zamknięty i otwiera się 5 stycznia", () => {
    const w = warstwa({}, "2027-01-04");
    expect(w.czyZamkniete("sklep")).toBe(true);
    expect(w.najblizszeOtwarcie("sklep")).toEqual({ data: "2027-01-05", od: undefined });
    expect(w.stanUlubionego("produkt", "hummus")?.jest).toBe(false);
  });

  it("niepotwierdzonej informacji gość nie widzi", () => {
    expect(warstwa().informacja("wynos")).toContain("2 zł");
    expect(warstwa().informacja("platnosc")).toBeUndefined();
  });

  it("piątek jest osobno, bo czeka na potwierdzenie", () => {
    const { wiersze } = warstwa().pobierzTydzienKuchni();
    expect(wiersze.map((w) => w.dni)).toEqual([[1, 4], [5, 5], [6, 6], [7, 7]]);
    expect(wiersze[1].potwierdzone).toBe(false);
  });
});

describe("gospodarstwo i sklep", () => {
  it("uprawy są ułożone według daty zbioru, a te bez daty na końcu", () => {
    expect(warstwa().pobierzUprawy().map((u) => u.roslina.id)).toEqual(["salata", "dymka", "kolendra", "rukola", "szpinak", "cukinia"]);
  });

  it("zbiór rukoli wypada 2 lutego", () => expect(warstwa().uprawaRosliny("rukola")?.zbior).toBe("2027-02-02"));

  it("dostępność nie zależy od uprawy", () => {
    const uprawy = zbiorPrzykladowy.uprawy.map((u) => ({ ...u, stan: "gotowe" as const }));
    expect(warstwa({ uprawy }).pobierzProdukt("rukola-peczek")?.dostepny).toBe(false);
  });

  it("każdy produkt ma cenę, a tytka na piątek kosztuje tyle, co jej zawartość", () => {
    const paczka = warstwa().pobierzPaczke();
    expect(paczka.zawarte.reduce((suma, p) => suma + p.cena, 0) * paczka.liczbaOdbiorow).toBe(paczka.cena);
    const produkty = zbiorPrzykladowy.produkty.map((p, i) => (i === 0 ? { ...p, cena: 0 } : p));
    expect(sprawdzZbior({ ...zbiorPrzykladowy, produkty })).toEqual(["produkty/chleb-poludniowy: brak ceny"]);
  });

  it("odbiory tytki zaczynają się w pierwszy piątek po dniu pokazu", () => {
    expect(warstwa().pobierzPaczke().odbiory).toEqual(["2027-01-08", "2027-01-15", "2027-01-22", "2027-01-29"]);
    expect(warstwa({}, "2027-01-08").pobierzPaczke().odbiory[0]).toBe("2027-01-15");
  });
});

describe("milonga", () => {
  it("pokazuje osiem najbliższych sobót, każdą z jednym DJ-em albo jeszcze bez niego", () => {
    expect(warstwa().pobierzWieczory().map((w) => [w.data, w.dj?.pseudonim])).toEqual([
      ["2027-01-09", "M&M's"], ["2027-01-16", "Darek"], ["2027-01-23", "Paweł"], ["2027-01-30", "Patryk"],
      ["2027-02-06", "Marek"], ["2027-02-13", "Maryna"], ["2027-02-20", "Sly"], ["2027-02-27", undefined],
    ]);
    expect(zbiorPrzykladowy.dje.some((d) => d.opis)).toBe(false);
  });

  it("drugi wpis na tę samą sobotę jest błędem", () => {
    const [pierwszy, ...reszta] = zbiorPrzykladowy.wieczory;
    const wieczory = [pierwszy, { ...pierwszy, id: "drugi", dj: "darek" }, ...reszta];
    expect(sprawdzZbior({ ...zbiorPrzykladowy, wieczory })).toEqual(["wieczory: dwa wpisy na ten sam dzień"]);
  });

  it("karnet to 5 wejść za 110 zł zamiast 125 zł, ważny 2 miesiące", () => {
    expect(warstwa().pobierzWieczory()[0].cenaWejscia).toBe(25);
    expect(warstwa().pobierzKarnet()).toMatchObject({ liczbaWejsc: 5, cena: 110, cenaOsobno: 125, waznoscMiesiecy: 2 });
  });

  it("w sobotę lista zaczyna się od dziś", () => {
    expect(warstwa({}, "2027-01-09").pobierzWieczory()[0].data).toBe("2027-01-09");
  });

  it("odwołany wieczór zostaje na liście, a DJ nie ma go w ulubionych", () => {
    const wieczory = zbiorPrzykladowy.wieczory.map((w, i) => (i === 0 ? { ...w, stan: "odwolany" as const } : w));
    const w = warstwa({ wieczory });
    expect(w.pobierzWieczory()[0].odwolany).toBe(true);
    expect(w.stanUlubionego("dj", "m-and-ms")).toMatchObject({ stan: "nie ma w grafiku", href: null });
  });
});

describe("podgląd zespołu", () => {
  it("ma pięć zakresów, a przy obsadzie milongi nie ma jeszcze nikogo", () => {
    const zakresy = warstwa().pobierzPodgladZespolu();
    expect(Object.fromEntries(zakresy.map((z) => [z.zakres, z.osoby]))).toEqual({
      "informacje-dnia": ["Kamila", "Emka"],
      sklep: ["Szymi"],
      gospodarstwo: ["Sly"],
      "obsada-milongi": [],
      kuchnia: ["Fabri", "Małysz", "Kasia", "Michu"],
    });
    for (const z of zakresy) {
      if (z.osoby.length) expect(z.osoby).toContain(z.wpis.imieAutora);
      else expect(z.wpis.imieAutora).toBeUndefined();
    }
  });

  it("wpis bez autora przechodzi tylko wtedy, gdy nikt nie ma tego zakresu", () => {
    const produkty = zbiorPrzykladowy.produkty.map((p, i) => (i === 0 ? { ...p, autor: null } : p));
    expect(sprawdzZbior({ ...zbiorPrzykladowy, produkty })).toHaveLength(1);
  });
});
