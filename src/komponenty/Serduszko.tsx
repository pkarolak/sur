"use client";

import { HeartIcon } from "@phosphor-icons/react";
import type { Id, TypUlubionego } from "@/dane";
import { czyUlubione, przelacz, przywroc, useUlubione } from "@/ulubione/stan";
import { pokazDymek } from "./Dymek";
import s from "./Serduszko.module.css";

/** Dotknięcie nie otwiera karty wpisu, a usunięcie można od razu cofnąć. */
export function Serduszko({ typ, id, nazwa, naSzkle = false }: {
  typ: TypUlubionego;
  id: Id;
  nazwa: string;
  /** W rogu ekranu wpisu, nad zdjęciem. */
  naSzkle?: boolean;
}) {
  const wybrane = czyUlubione(useUlubione(), typ, id);
  return (
    <button
      type="button"
      className={`${s.serduszko} ${naSzkle ? `szklo ${s.naSzkle}` : ""}`}
      data-ksztalt={naSzkle ? "kolo" : undefined}
      aria-pressed={wybrane}
      aria-label={`Ulubione: ${nazwa}`}
      onClick={() => {
        const usuniete = przelacz(typ, id);
        if (usuniete) pokazDymek("Usunięto z ulubionych", { podpis: "Cofnij", wykonaj: () => przywroc(usuniete) });
        else pokazDymek("Dodano do ulubionych");
      }}
    >
      <HeartIcon size={22} weight={wybrane ? "fill" : "light"} className={wybrane ? s.wybrane : undefined} />
    </button>
  );
}
