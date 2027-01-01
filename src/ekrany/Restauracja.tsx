"use client";

import { ArrowDownIcon, CookingPotIcon, MoonStarsIcon } from "@phosphor-icons/react";
import { Suspense } from "react";
import { dane, pelnaData, wDniu, type KartaWidok, type KtoryDzien } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { GodzinyKuchni } from "@/komponenty/GodzinyKuchni";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { StanPusty } from "@/komponenty/StanPusty";
import { WierszDania } from "@/komponenty/WierszDania";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { spokojnyRuch } from "@/nawigacja/przejscia";
import { t } from "@/typografia";
import { LISTA_POR, PORY, useStanEkranu, type Pora } from "./useStanEkranu";
import s from "./Restauracja.module.css";

const Menu = ({ karta, dzien }: { karta: KartaWidok; dzien: KtoryDzien }) => (
  <>
    {karta.grupy.map((g) => (
      <Sekcja key={g.grupa} tytul={g.nazwa} poziom={3}>
        <Lista>
          {g.pozycje.map((p) => (
            <li key={p.danie.id} id={`${dzien}-${p.danie.id}`}>
              <WierszDania danie={p.danie} pozycja={p} naglowek="h4" />
            </li>
          ))}
        </Lista>
      </Sekcja>
    ))}
    <p className={s.wynos}>{t(dane.informacja("wynos") ?? "")}</p>
  </>
);

function Widok({ stan }: { stan: Pora }) {
  const dzis = dane.pobierzKarte("dzis");
  const jutro = stan === "wieczor" ? dane.pobierzKarte("jutro") : null;
  const godziny = dane.godzinyDnia("kuchnia", dane.dzis);
  const zamkniete = stan === "zamkniete" || Boolean(godziny?.zamkniete);
  const otwarcie = dane.najblizszeOtwarcie("kuchnia");
  // Pierwsze danie główne dnia. Bez menu nie ma czego pokazać, więc ekran zaczyna się od tytułu.
  const naGorze = zamkniete || stan === "rano" ? undefined : dzis?.grupy.flatMap((g) => g.pozycje).find((p) => p.danie.grupa === "dania" && p.danie.zdjecie)?.danie;
  // Wieczorem przerwa już minęła.
  const komunikat = stan === "wieczor" ? undefined : dane.pobierzKomunikat()?.tresc;

  return (
    <EkranZakladki
      tytul="Restauracja"
      obraz={naGorze && <ZdjecieDania danie={naGorze} rozmiar="ozdoba" />}
      stany={{ aktualny: stan, sciezka: "/restauracja", lista: LISTA_POR }}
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
                <Menu karta={dzis} dzien="dzis" />
                <p className={s.podKarta}>
                  {t(`Karta z ${dzis.ostatniaZmiana}.`)}
                </p>
              </>
            )}
          </Sekcja>

          {jutro && (
            <Sekcja id="jutro" tytul="Jutro" obok={pelnaData(jutro.data)}>
              <GodzinyKuchni godziny={dane.godzinyDnia("kuchnia", jutro.data)} />
              <Menu karta={jutro} dzien="jutro" />
            </Sekcja>
          )}
        </>
      )}
    </EkranZakladki>
  );
}

const ZAdresu = () => <Widok stan={useStanEkranu(PORY, "dzien")} />;

export const Restauracja = () => (
  <Suspense fallback={<Widok stan="dzien" />}>
    <ZAdresu />
  </Suspense>
);
