"use client";

import { ArrowDownIcon, CookingPotIcon, MoonStarsIcon } from "@phosphor-icons/react";
import { Suspense } from "react";
import { dane, pelnaData, wDniu, type KartaWidok, type KtoryDzien, type PozycjaWidok } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { Etykiety } from "@/komponenty/Etykiety";
import { GodzinyKuchni } from "@/komponenty/GodzinyKuchni";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { Serduszko } from "@/komponenty/Serduszko";
import { StanPusty } from "@/komponenty/StanPusty";
import { Wiadomosc } from "@/komponenty/Wiadomosc";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { spokojnyRuch } from "@/nawigacja/przejscia";
import { t, zloty } from "@/typografia";
import { useStanEkranu } from "./useStanEkranu";
import s from "./Restauracja.module.css";

const STANY = ["dzien", "wieczor", "rano", "zamkniete"] as const;
type Stan = (typeof STANY)[number];

const LISTA_STANOW = [
  { id: "dzien", nazwa: "W ciągu dnia" },
  { id: "wieczor", nazwa: "Wieczór, jest menu na jutro" },
  { id: "rano", nazwa: "Rano, przed menu" },
  { id: "zamkniete", nazwa: "Dzień wolny" },
];

function Pozycja({ pozycja, dzien }: { pozycja: PozycjaWidok; dzien: KtoryDzien }) {
  const { danie, cena, wielkosc, druga, odGodziny, zUpraw } = pozycja;
  const wyprzedane = pozycja.stan === "wyprzedane";
  const ceny = [...(cena === undefined ? [] : [{ cena, wielkosc }]), ...(druga ? [druga] : [])];
  return (
    <li id={`${dzien}-${danie.id}`} className={`${s.pozycja} ${wyprzedane ? s.wyprzedana : ""}`}>
      <ZdjecieDania danie={danie} />
      <div className={s.opis}>
        <h4 className={s.nazwa}>
          <Odnosnik href={`/restauracja/${danie.id}`} className={s.odnosnik}>{t(danie.nazwa)}</Odnosnik>
        </h4>
        <div className={s.dol}>
          <div className={s.lewa}>
            <Etykiety danie={danie} pozycja={pozycja} />
            {wyprzedane ? <p className={s.pora}>wyprzedane</p> : odGodziny && <p className={s.pora}>{`od ${odGodziny}`}</p>}
            {zUpraw.length > 0 && (
              <p>
                z&nbsp;upraw:{" "}
                {zUpraw.map((r, i) => (
                  <span key={r.id}>
                    {i > 0 && ", "}
                    <Odnosnik href={`/gospodarstwo/${r.id}`} className={s.roslina}>{r.nazwa.toLowerCase()}</Odnosnik>
                  </span>
                ))}
              </p>
            )}
          </div>
          <div className={s.prawa}>
            <div className={s.ceny}>
              {ceny.map((c) => (
                <p key={c.cena} className={s.cena}>
                  {c.wielkosc && <small>{c.wielkosc}</small>}
                  {zloty(c.cena)}
                </p>
              ))}
            </div>
            <Serduszko typ="danie" id={danie.id} nazwa={danie.nazwa} />
          </div>
        </div>
      </div>
    </li>
  );
}

const Menu = ({ karta, dzien }: { karta: KartaWidok; dzien: KtoryDzien }) => (
  <>
    {karta.grupy.map((g) => (
      <Sekcja key={g.grupa} tytul={g.nazwa} poziom={3}>
        <Lista>
          {g.pozycje.map((p) => (
            <Pozycja key={p.danie.id} pozycja={p} dzien={dzien} />
          ))}
        </Lista>
      </Sekcja>
    ))}
    <p className={s.wynos}>{t(dane.informacja("wynos") ?? "")}</p>
  </>
);

function Widok({ stan }: { stan: Stan }) {
  const dzis = dane.pobierzKarte("dzis");
  const jutro = stan === "wieczor" ? dane.pobierzKarte("jutro") : null;
  const godziny = dane.godzinyDnia("kuchnia", dane.dzis);
  const zamkniete = stan === "zamkniete" || Boolean(godziny?.zamkniete);
  const otwarcie = dane.najblizszeOtwarcie("kuchnia");
  // Wieczorem przerwa już minęła.
  const komunikat = stan === "wieczor" ? undefined : dane.pobierzKomunikat()?.tresc;

  return (
    <EkranZakladki
      tytul="Restauracja"
      stany={{ aktualny: stan, sciezka: "/restauracja", lista: LISTA_STANOW }}
      kuchniaZamknieta={zamkniete}
    >
      {zamkniete ? (
        <StanPusty ikona={<MoonStarsIcon size={32} />} tytul="Dziś zamknięte">
          {otwarcie && <p>{t(`Wracamy ${wDniu(otwarcie.data)}${otwarcie.od ? `, od ${otwarcie.od}` : ""}.`)}</p>}
        </StanPusty>
      ) : (
        <>
          {jutro && (
            <button
              type="button"
              className={s.doJutra}
              onClick={() => {
                const cel = document.getElementById("jutro");
                cel?.scrollIntoView({ behavior: spokojnyRuch() ? "instant" : "smooth" });
                cel?.querySelector("h2")?.focus({ preventScroll: true });
              }}
            >
              Jest już menu na jutro
              <ArrowDownIcon size={18} weight="bold" aria-hidden="true" />
            </button>
          )}

          <Sekcja tytul="Dziś" obok={pelnaData(dane.dzis)}>
            <GodzinyKuchni godziny={godziny} komunikat={komunikat} />
            {!dzis || stan === "rano" ? (
              <StanPusty ikona={<CookingPotIcon size={32} />} tytul={t(`Menu pojawi się około ${dane.godzinaDzisiejszejKarty}`)} />
            ) : (
              <>
                {dzis.wstep && <Wiadomosc autor={dzis.wstep.autor} tresc={dzis.wstep.tresc} />}
                <Menu karta={dzis} dzien="dzis" />
                <p className={s.podKarta}>
                  {t(`Skład i alergeny są na stronie dania, na razie niepełne. Przy alergii zapytaj w kuchni. Karta z ${dzis.ostatniaZmiana}.`)}
                </p>
              </>
            )}
          </Sekcja>

          {jutro && (
            <Sekcja id="jutro" tytul="Jutro" obok={`${pelnaData(jutro.data)}, może się zmienić`}>
              <GodzinyKuchni godziny={dane.godzinyDnia("kuchnia", jutro.data)} />
              <Menu karta={jutro} dzien="jutro" />
            </Sekcja>
          )}
        </>
      )}
    </EkranZakladki>
  );
}

const ZAdresu = () => <Widok stan={useStanEkranu(STANY, "dzien")} />;

export const Restauracja = () => (
  <Suspense fallback={<Widok stan="dzien" />}>
    <ZAdresu />
  </Suspense>
);
