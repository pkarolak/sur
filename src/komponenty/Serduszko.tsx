"use client";

import { HeartIcon } from "@phosphor-icons/react";
import type { Id, TypUlubionego } from "@/dane";
import { czyUlubione, przelacz, przywroc, useUlubione } from "@/ulubione/stan";
import { pokazDymek } from "./Dymek";
import s from "./Serduszko.module.css";

/** Dotknięcie nie otwiera karty wpisu, a usunięcie można od razu cofnąć. */
export function Serduszko({ typ, id, nazwa, naCiemnym = false }: {
  typ: TypUlubionego;
  id: Id;
  nazwa: string;
  naCiemnym?: boolean;
}) {
  const wybrane = czyUlubione(useUlubione(), typ, id);
  return (
    <button
      type="button"
      className={`${s.serduszko} ${naCiemnym ? s.naCiemnym : ""}`}
      aria-pressed={wybrane}
      aria-label={`Ulubione: ${nazwa}`}
      onClick={() => {
        const usuniete = przelacz(typ, id);
        if (usuniete) pokazDymek("Usunięto z ulubionych", { podpis: "Cofnij", wykonaj: () => przywroc(usuniete) });
        else pokazDymek("Dodano do ulubionych");
      }}
    >
      <HeartIcon size={22} weight={wybrane ? "fill" : "regular"} className={wybrane ? s.wybrane : undefined} />
    </button>
  );
}
