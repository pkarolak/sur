import { LeafIcon } from "@phosphor-icons/react/dist/ssr";
import type { CechaDania, Danie, Oznaczenie, PozycjaWidok } from "@/dane";
import s from "./Etykiety.module.css";

/** Wielkimi literami, tak jak we wpisach Południa. */
const OZNACZENIA: Record<Oznaczenie, { tekst: string; ton: string }> = {
  LIMIT: { tekst: "LIMIT", ton: s.limit },
  OSTATNI: { tekst: "OSTATNIE PORCJE", ton: s.ostatnie },
  NOWOŚĆ: { tekst: "NOWOŚĆ", ton: s.zwykla },
};

const CECHY: Record<CechaDania, { tekst: string; ton: string; lisc?: boolean }> = {
  jarskie: { tekst: "JARSKIE", ton: s.jarskie, lisc: true },
  weganskie: { tekst: "WEGAŃSKIE", ton: s.jarskie, lisc: true },
  ostre: { tekst: "OSTRE", ton: s.zwykla },
};

/** Oznaczenie z karty dnia i cechy dania, wszędzie tak samo. */
export function Etykiety({ danie, pozycja }: { danie: Danie; pozycja?: PozycjaWidok }) {
  const oznaczenie = pozycja?.stan === "jest" && pozycja.oznaczenie;
  const lista = [...(oznaczenie ? [OZNACZENIA[oznaczenie]] : []), ...danie.cechy.map((c) => CECHY[c])];
  if (!lista.length) return null;
  return (
    <ul className={s.etykiety}>
      {lista.map((e) => (
        <li key={e.tekst} className={e.ton}>
          {"lisc" in e && <LeafIcon size="1.1em" weight="fill" aria-hidden="true" />}
          {e.tekst}
        </li>
      ))}
    </ul>
  );
}
