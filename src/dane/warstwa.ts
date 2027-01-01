import {
  dodajDni, dzienMiesiac, dzienTygodnia, koniecMiesiaca, naDate, najblizszy, nazwaDnia, roznicaDni, wielka,
} from "./daty";
import type {
  Alergen, Cennik, DataIso, Danie, Dj, Forma, Godzina, GrupaDania, GrupaProduktu, Id, Mem, Miejsce, Osoba, Oznaczenie, Paczka,
  PozycjaKarty, Produkt, Przedzial, Przepis, Roslina, StanUprawy, TrybMaili, TypUlubionego,
  WydarzenieGospodarstwa, Zakres, Zbior,
} from "./typy";

export type KtoryDzien = "dzis" | "jutro";

export interface PozycjaWidok extends Omit<PozycjaKarty, "danie"> {
  danie: Danie;
  zUpraw: Roslina[];
}

export interface KartaWidok {
  data: DataIso;
  ostatniaZmiana: Godzina;
  grupy: { grupa: GrupaDania; nazwa: string; pozycje: PozycjaWidok[] }[];
  zNaszychUpraw: Roslina[];
}

export interface DanieWidok {
  danie: Danie;
  grupa: string;
  /** Pozycja w karcie na ten dzień, jeśli danie w niej jest. */
  dzis?: PozycjaWidok;
  jutro?: PozycjaWidok;
  zUpraw: Roslina[];
  alergeny: string[];
}

export interface WypiekWidok {
  produkt: Produkt;
  oznaczenie?: Oznaczenie;
  uwaga?: string;
}

export interface MemWidok {
  data: DataIso;
  obraz: Mem["obraz"];
}

export interface PromocjaWidok {
  tytul: string;
  produkt: Produkt;
  sztuk: number;
  cena: number;
  cenaOsobno: number;
  doDnia: DataIso;
}

export interface UprawaWidok {
  roslina: Roslina;
  stan: StanUprawy;
  ilosc?: string;
  zbior?: DataIso;
}

export interface WieczorWidok {
  data: DataIso;
  od: Godzina;
  do: Godzina;
  odwolany: boolean;
  muzyka?: string;
  cenaWejscia?: number;
  dlaPoczatkujacych?: string;
  dj: Dj | null;
}

export type GodzinyDnia =
  | { zamkniete: true; powod?: string }
  | { zamkniete: false; przedzialy: Przedzial[]; przerwa?: Przedzial; powod?: string }
  | null;

export interface StanUlubionego {
  nazwa: string;
  stan: string;
  /** Dobra wiadomość dla gościa: jest w karcie, w sklepie albo w grafiku. */
  jest: boolean;
  href: string | null;
}

export interface PodgladZakresu {
  zakres: Zakres;
  osoby: string[];
  wpis: { rodzaj: string; tresc: string; imieAutora?: string; href: string; gdzie: string };
}

const GRUPY_DAN: { grupa: GrupaDania; nazwa: string }[] = [
  { grupa: "zupy", nazwa: "Zupy" },
  { grupa: "dania", nazwa: "Dania" },
  { grupa: "slodkie", nazwa: "Na słodko" },
];

const miara = (wielkosc?: string) => parseFloat(wielkosc ?? "") || 0;

/** Na listach jest tylko cena pełnej, czyli największej porcji. */
export function pelnaPorcja({ cena, wielkosc, druga }: Cennik): { cena: number; wielkosc?: string } | undefined {
  if (cena === undefined) return druga;
  return druga && miara(druga.wielkosc) > miara(wielkosc) ? druga : { cena, wielkosc };
}

const NAZWY_ALERGENOW: Record<Alergen, string> = {
  gluten: "gluten",
  skorupiaki: "skorupiaki",
  jaja: "jaja",
  ryby: "ryby",
  "orzeszki-ziemne": "orzeszki ziemne",
  soja: "soja",
  mleko: "mleko",
  orzechy: "orzechy",
  seler: "seler",
  gorczyca: "gorczyca",
  sezam: "sezam",
  siarczyny: "siarczyny",
  lubin: "łubin",
  mieczaki: "mięczaki",
};

const GRUPY_PRODUKTOW: { grupa: GrupaProduktu; nazwa: string }[] = [
  { grupa: "z-gospodarstwa", nazwa: "Z gospodarstwa" },
  { grupa: "do-domu", nazwa: "Do domu" },
];

const odmien = (forma: Forma, meska: string, zenska: string, mnoga: string) =>
  ({ meska, zenska, mnoga })[forma];

export const slowoDostepny = (p: Produkt) =>
  p.dostepny
    ? odmien(p.forma, "dostępny", "dostępna", "dostępne")
    : "brak";

export function slowoUprawy(roslina: Roslina, stan: StanUprawy): string {
  switch (stan) {
    case "rosnie":
      return roslina.forma === "mnoga" ? "rosną" : "rośnie";
    case "gotowe":
      return odmien(roslina.forma, "gotowy do zbioru", "gotowa do zbioru", "gotowe do zbioru");
    case "zebrane":
      return odmien(roslina.forma, "zebrany", "zebrana", "zebrane");
    case "poza-sezonem":
      return "poza sezonem";
  }
}

/**
 * Jedyne miejsce, z którego ekrany biorą treść. Przyjmuje zbiór wpisów i dzień,
 * dzięki czemu te same reguły działają na danych pokazu, testowych i kiedyś na Sanity.
 */
export function utworzWarstwe(zbior: Zbior, dzis: DataIso) {
  const jutro = dodajDni(dzis, 1);
  const data = (d: Parameters<typeof naDate>[0]) => naDate(d, dzis);
  const ktoryDzien = (k: KtoryDzien) => (k === "dzis" ? dzis : jutro);

  const znajdz = <T extends { id: Id }>(lista: T[], id: Id): T => {
    const wpis = lista.find((w) => w.id === id);
    if (!wpis) throw new Error(`Brak wpisu „${id}”`);
    return wpis;
  };

  const ustawienia = zbior.ustawienia[0];
  const jutroJestPublikowane = ustawienia.tryb === "dzien-wczesniej";

  /** W dzień wolny nie ma godziny do wstawienia, więc powitania też nie ma. */
  function pobierzPowitanie(): { autor: Osoba; tresc: string; zakonczenie?: string } | null {
    const wpis = zbior.powitania.find((p) => data(p.data) === dzis);
    const g = godzinyDnia("kuchnia", dzis);
    if (!wpis || !g || g.zamkniete) return null;
    return { autor: znajdz(zbior.osoby, wpis.autor), tresc: wpis.tresc.replace("{zamkniecie}", g.przedzialy.at(-1)!.do), zakonczenie: wpis.zakonczenie };
  }

  /** Najnowszy, więc w dzień bez wpisu zostaje poprzedni. */
  function pobierzMem(): MemWidok | null {
    const [mem] = zbior.memy.map((m) => ({ ...m, data: data(m.data) })).filter((m) => m.data <= dzis).sort((a, b) => b.data.localeCompare(a.data));
    return mem ? { data: mem.data, obraz: mem.obraz } : null;
  }

  function pobierzPromocje(): PromocjaWidok | null {
    for (const { tytul, sztuk, cena, ...p } of zbior.promocje) {
      const od = data(p.data);
      const doDnia = koniecMiesiaca(od);
      if (dzis < od || dzis > doDnia) continue;
      const produkt = znajdz(zbior.produkty, p.produkt);
      return { tytul, sztuk, cena, cenaOsobno: sztuk * produkt.cena, doDnia, produkt };
    }
    return null;
  }

  function pobierzKarte(k: KtoryDzien): KartaWidok | null {
    if (k === "jutro" && !jutroJestPublikowane) return null;
    const karta = zbior.karty.find((w) => data(w.data) === ktoryDzien(k) && w.stan === "opublikowana");
    if (!karta) return null;
    const pozycje = karta.pozycje
      .filter((p) => p.stan !== "zamienione")
      .map((p): PozycjaWidok => {
        const danie = znajdz(zbior.dania, p.danie);
        return {
          ...p,
          danie,
          zUpraw: (danie.rosliny ?? [])
            .filter((id) => karta.zNaszychUpraw.includes(id))
            .map((id) => znajdz(zbior.rosliny, id)),
        };
      });
    return {
      data: data(karta.data),
      ostatniaZmiana: karta.ostatniaZmiana,
      grupy: GRUPY_DAN.map((g) => ({
        ...g,
        pozycje: pozycje.filter((p) => p.danie.grupa === g.grupa),
      })).filter((g) => g.pozycje.length > 0),
      zNaszychUpraw: karta.zNaszychUpraw.map((id) => znajdz(zbior.rosliny, id)),
    };
  }

  const pozycjaDania = (k: KtoryDzien, id: Id) =>
    pobierzKarte(k)?.grupy.flatMap((g) => g.pozycje).find((p) => p.danie.id === id);

  function pobierzDanie(id: Id): DanieWidok | null {
    const danie = zbior.dania.find((d) => d.id === id);
    if (!danie) return null;
    const dzisiaj = pozycjaDania("dzis", id);
    const jutrzejsza = pozycjaDania("jutro", id);
    return {
      danie,
      grupa: GRUPY_DAN.find((g) => g.grupa === danie.grupa)!.nazwa,
      dzis: dzisiaj,
      jutro: jutrzejsza,
      zUpraw: [...new Set([...(dzisiaj?.zUpraw ?? []), ...(jutrzejsza?.zUpraw ?? [])])],
      alergeny: danie.alergeny.map((a) => NAZWY_ALERGENOW[a]),
    };
  }

  function pobierzWypieki(k: KtoryDzien): { data: DataIso; ostatniaZmiana: Godzina; wypieki: WypiekWidok[] } | null {
    if (k === "jutro" && !jutroJestPublikowane) return null;
    const lista = zbior.listyWypiekow.find((w) => data(w.data) === ktoryDzien(k) && w.stan === "opublikowana");
    if (!lista) return null;
    return {
      data: data(lista.data),
      ostatniaZmiana: lista.ostatniaZmiana,
      wypieki: lista.wypieki.map((w) => ({ ...w, produkt: znajdz(zbior.produkty, w.produkt) })),
    };
  }

  const pobierzProdukt = (id: Id) => zbior.produkty.find((p) => p.id === id) ?? null;
  const pobierzProdukty = () => zbior.produkty;

  const pobierzGrupyProduktow = () =>
    GRUPY_PRODUKTOW.map((g) => ({ ...g, produkty: zbior.produkty.filter((p) => p.grupa === g.grupa) }));

  /** Wpis na dzisiejszej liście wypieków, jeśli produkt na niej jest. */
  const dzisiejszyWypiek = (id: Id) => pobierzWypieki("dzis")?.wypieki.find((w) => w.produkt.id === id);

  const uprawaRosliny = (id: Id): UprawaWidok | null => {
    const u = zbior.uprawy.find((w) => w.roslina === id);
    return u
      ? { roslina: znajdz(zbior.rosliny, id), stan: u.stan, ilosc: u.ilosc, zbior: u.zbior && data(u.zbior) }
      : null;
  };

  /** Według daty zbioru, a uprawy bez daty na końcu. */
  const pobierzUprawy = (): UprawaWidok[] =>
    zbior.uprawy
      .map((u) => uprawaRosliny(u.roslina)!)
      .sort((a, b) => (a.zbior ?? "9999").localeCompare(b.zbior ?? "9999"));

  const pobierzPrzepis = (id: Id): Przepis | null => zbior.przepisy.find((p) => p.id === id) ?? null;

  function pobierzRosline(id: Id) {
    const roslina = zbior.rosliny.find((r) => r.id === id);
    if (!roslina) return null;
    const karta = pobierzKarte("dzis");
    return {
      roslina,
      uprawa: uprawaRosliny(id),
      przepisy: zbior.przepisy.filter((p) => p.rosliny.includes(id)),
      produkty: zbior.produkty.filter((p) => p.roslina === id),
      dania: karta
        ? karta.grupy.flatMap((g) => g.pozycje).filter((p) => p.zUpraw.some((r) => r.id === id))
        : [],
    };
  }

  const pobierzWydarzenia = (): (Omit<WydarzenieGospodarstwa, "data" | "rosliny"> & { data: DataIso; rosliny: Roslina[] })[] =>
    zbior.wydarzenia.map((w) => ({
      ...w,
      data: data(w.data),
      rosliny: (w.rosliny ?? []).map((id) => znajdz(zbior.rosliny, id)),
    }));

  /** Wyjątek zastępuje godziny tygodniowe, a przerwa wycina z nich fragment. */
  function godzinyDnia(miejsce: Miejsce, dzien: DataIso): GodzinyDnia {
    const wpis = zbior.godziny.find((g) => g.miejsce === miejsce);
    if (!wpis) return null;
    const wyjatki = wpis.wyjatki.filter((w) => {
      const od = data(w.dzien);
      const doDnia = w.doDnia ? data(w.doDnia) : od;
      return dzien >= od && dzien <= doDnia;
    });
    const zamkniecie = wyjatki.find((w) => w.zamkniete);
    if (zamkniecie) return { zamkniete: true, powod: zamkniecie.powod };
    const inne = wyjatki.find((w) => w.godziny);
    const calosc = inne?.godziny ?? wpis.tydzien?.[dzienTygodnia(dzien)];
    if (!calosc) return wpis.tydzien ? { zamkniete: true } : null;
    const przerwa = wyjatki.find((w) => w.przerwa)?.przerwa;
    return {
      zamkniete: false,
      przedzialy: przerwa
        ? [{ od: calosc.od, do: przerwa.od }, { od: przerwa.do, do: calosc.do }]
        : [calosc],
      przerwa,
      powod: inne?.powod,
    };
  }

  const czyZamkniete = (miejsce: Miejsce, dzien: DataIso = dzis) => godzinyDnia(miejsce, dzien)?.zamkniete ?? false;

  function najblizszeOtwarcie(miejsce: Miejsce, po: DataIso = dzis): { data: DataIso; od?: Godzina } | null {
    for (let i = 1; i <= 60; i++) {
      const dzien = dodajDni(po, i);
      const g = godzinyDnia(miejsce, dzien);
      if (!g?.zamkniete) return { data: dzien, od: g?.przedzialy[0]?.od };
    }
    return null;
  }

  /** Tydzień pogrupowany w zakresy dni o tych samych godzinach oraz najbliższe wyjątki. */
  function pobierzTydzienKuchni() {
    const wpis = zbior.godziny.find((g) => g.miejsce === "kuchnia")!;
    const wiersze: { dni: [number, number]; godziny: Przedzial; potwierdzone: boolean }[] = [];
    for (let dzien = 1; dzien <= 7; dzien++) {
      const g = wpis.tydzien?.[dzien];
      if (!g) continue;
      const potwierdzone = !wpis.niepotwierdzone?.includes(dzien);
      const ostatni = wiersze.at(-1);
      if (
        ostatni && ostatni.dni[1] === dzien - 1 && ostatni.potwierdzone === potwierdzone &&
        ostatni.godziny.od === g.od && ostatni.godziny.do === g.do
      ) ostatni.dni[1] = dzien;
      else wiersze.push({ dni: [dzien, dzien], godziny: g, potwierdzone });
    }
    const wyjatki = wpis.wyjatki
      .filter((w) => w.godziny && roznicaDni(dzis, data(w.dzien)) >= 0 && roznicaDni(dzis, data(w.dzien)) <= 14)
      .map((w) => ({ data: data(w.dzien), godziny: w.godziny!, powod: w.powod }));
    return { wiersze, wyjatki };
  }

  const pobierzKomunikat = () => zbior.komunikaty.find((k) => data(k.dzien) === dzis) ?? null;
  /** Treść potwierdzonej informacji. Niepotwierdzonej gość nie widzi. */
  const informacja = (id: Id) => zbior.informacje.find((i) => i.id === id && i.potwierdzona)?.tresc;

  const pobierzWieczory = (): WieczorWidok[] =>
    zbior.wieczory
      .map((w) => ({
        data: data(w.data),
        od: w.od,
        do: w.do,
        odwolany: w.stan === "odwolany",
        muzyka: w.muzyka,
        cenaWejscia: w.cenaWejscia,
        dlaPoczatkujacych: w.dlaPoczatkujacych,
        dj: w.dj === null ? null : znajdz(zbior.dje, w.dj),
      }))
      .filter((w) => w.data >= dzis)
      .sort((a, b) => a.data.localeCompare(b.data))
      .slice(0, 8);

  const pobierzWieczor = (d: DataIso) => pobierzWieczory().find((w) => w.data === d) ?? null;

  function pobierzPaczke(): Paczka & { odbiory: DataIso[]; zawarte: Produkt[] } {
    const paczka = zbior.paczki[0];
    const pierwszy = najblizszy(jutro, paczka.dzienOdbioru);
    return {
      ...paczka,
      odbiory: Array.from({ length: paczka.liczbaOdbiorow }, (_, i) => dodajDni(pierwszy, i * 7)),
      zawarte: (paczka.produkty ?? []).map((id) => znajdz(zbior.produkty, id)),
    };
  }

  const pobierzKarnet = () => zbior.karnety[0];
  const pobierzKlub = () => zbior.kluby[0];

  function stanUlubionego(typ: TypUlubionego, id: Id): StanUlubionego | null {
    if (typ === "danie") {
      const danie = zbior.dania.find((d) => d.id === id);
      if (!danie) return null;
      const dzisJest = Boolean(pozycjaDania("dzis", id));
      const jutroJest = Boolean(pozycjaDania("jutro", id));
      return {
        nazwa: danie.nazwa,
        stan: dzisJest && jutroJest ? "dziś i jutro w karcie" : dzisJest ? "dziś w karcie" : jutroJest ? "jutro w karcie" : "nie ma w karcie",
        jest: dzisJest || jutroJest,
        href: `/restauracja/${id}`,
      };
    }
    if (typ === "produkt") {
      const p = pobierzProdukt(id);
      if (!p) return null;
      const zamkniete = czyZamkniete("sklep");
      return {
        nazwa: p.nazwa,
        stan: zamkniete ? "sklep dziś zamknięty" : slowoDostepny(p),
        jest: !zamkniete && p.dostepny,
        href: `/sklep/${id}`,
      };
    }
    if (typ === "roslina") {
      const u = uprawaRosliny(id);
      if (!u) return null;
      const termin = u.zbior && (u.zbior > dzis ? `, zbiór ${dzienMiesiac(u.zbior)}` : ` ${dzienMiesiac(u.zbior)}`);
      return {
        nazwa: u.roslina.nazwa,
        stan: slowoUprawy(u.roslina, u.stan) + (termin ?? ""),
        jest: u.stan === "gotowe" || u.stan === "zebrane",
        href: `/gospodarstwo/${id}`,
      };
    }
    const dj = zbior.dje.find((d) => d.id === id);
    if (!dj) return null;
    const wieczor = pobierzWieczory().find((w) => !w.odwolany && w.dj?.id === id);
    return {
      nazwa: `DJ ${dj.pseudonim}`,
      stan: wieczor ? `gra ${dzienMiesiac(wieczor.data)}` : "nie ma w grafiku",
      jest: Boolean(wieczor),
      href: wieczor ? `/milonga/${wieczor.data}` : null,
    };
  }

  const osobyZakresu = (zakres: Osoba["zakresy"][number]) =>
    zbior.osoby.filter((o) => o.aktywna && o.zakresy.includes(zakres));

  /** Po jednym wpisie z każdego zakresu, razem z miejscem, w którym widzi go gość. */
  function pobierzPodgladZespolu(): PodgladZakresu[] {
    const komunikat = zbior.komunikaty[0];
    const wypieki = zbior.listyWypiekow.find((l) => data(l.data) === dzis) ?? zbior.listyWypiekow[0];
    const uprawa = zbior.uprawy[0];
    const wieczor = zbior.wieczory[0];
    const przepis = zbior.przepisy[0];
    const roslina = znajdz(zbior.rosliny, uprawa.roslina);
    const wpisy: Record<Zakres, Omit<PodgladZakresu["wpis"], "imieAutora"> & { autor: Id | null }> = {
      "informacje-dnia": { rodzaj: "Ważny komunikat", tresc: komunikat.tresc, autor: komunikat.autor, href: "/restauracja", gdzie: "Restauracja" },
      sklep: {
        rodzaj: "Lista wypieków na dziś",
        tresc: wielka(wypieki.wypieki.map((w) => znajdz(zbior.produkty, w.produkt).nazwa.toLowerCase()).join(", ")) + ".",
        autor: wypieki.autor, href: "/sklep", gdzie: "Sklep",
      },
      gospodarstwo: {
        rodzaj: "Uprawa",
        tresc: [`${roslina.nazwa} ${slowoUprawy(roslina, uprawa.stan)}`, uprawa.ilosc, uprawa.zbior && `zbiór ${dzienMiesiac(data(uprawa.zbior))}`].filter(Boolean).join(", ") + ".",
        autor: uprawa.autor, href: `/gospodarstwo/${roslina.id}`, gdzie: `karta rośliny: ${roslina.nazwa}`,
      },
      "obsada-milongi": {
        rodzaj: "Wieczór",
        tresc: [`${wielka(nazwaDnia(data(wieczor.data)))}, ${dzienMiesiac(data(wieczor.data))}${wieczor.dj === null ? "" : `: DJ ${znajdz(zbior.dje, wieczor.dj).pseudonim}`}.`, wieczor.muzyka].filter(Boolean).join(" "),
        autor: wieczor.autor, href: `/milonga/${data(wieczor.data)}`, gdzie: "karta wieczoru",
      },
      kuchnia: { rodzaj: "Przepis", tresc: `${przepis.tytul}, ${przepis.czas}, podpis „${przepis.podpis}”.`, autor: przepis.autor, href: `/gospodarstwo/przepisy/${przepis.id}`, gdzie: "przepis" },
    };
    return (Object.keys(wpisy) as Zakres[]).map((zakres) => {
      const { autor, ...wpis } = wpisy[zakres];
      return { zakres, osoby: osobyZakresu(zakres).map((o) => o.imie), wpis: { ...wpis, imieAutora: autor === null ? undefined : znajdz(zbior.osoby, autor).imie } };
    });
  }

  const imieAutora = (id: Id) => znajdz(zbior.osoby, id).imie;

  return {
    dzis,
    jutro,
    ustawienia,
    /** O tej godzinie pojawia się dzisiejsza karta, jeśli nie opublikowano jej wieczorem. */
    godzinaDzisiejszejKarty: ustawienia.godziny["ten-sam-dzien"].karta,
    pobierzPowitanie,
    pobierzMem,
    pobierzPromocje,
    pobierzKarte,
    pobierzDanie,
    pobierzDania: () => zbior.dania,
    pobierzWypieki,
    pobierzProdukt,
    pobierzProdukty,
    pobierzGrupyProduktow,
    dzisiejszyWypiek,
    pobierzUprawy,
    uprawaRosliny,
    pobierzRosline,
    pobierzRosliny: () => zbior.rosliny,
    pobierzPrzepis,
    pobierzPrzepisy: () => zbior.przepisy,
    pobierzWydarzenia,
    godzinyDnia,
    czyZamkniete,
    najblizszeOtwarcie,
    pobierzTydzienKuchni,
    pobierzKomunikat,
    informacja,
    pobierzWieczory,
    pobierzDjow: () => zbior.dje,
    pobierzWieczor,
    pobierzPaczke,
    pobierzKarnet,
    pobierzKlub,
    stanUlubionego,
    osobyZakresu,
    imieAutora,
    pobierzPodgladZespolu,
  };
}

export type WarstwaDanych = ReturnType<typeof utworzWarstwe>;
export const DOMYSLNY_TRYB_MAILI: TrybMaili = "codziennie";
