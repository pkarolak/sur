import type { GodzinyDnia } from "@/dane";
import { zakres } from "@/typografia";
import s from "./GodzinyKuchni.module.css";

/** Godziny kuchni w jednym wierszu. W święto obok stoi jego nazwa. */
export function GodzinyKuchni({ godziny }: { godziny: GodzinyDnia }) {
  if (!godziny || godziny.zamkniete) return null;
  return (
    <div className={s.godziny}>
      <p className={s.wiersz}>
        <span className={s.podpis}>Kuchnia</span>{" "}
        <span className={s.zakres}>{zakres(godziny.od, godziny.do)}</span>
      </p>
      {godziny.powod && <span className={s.podpis}>{godziny.powod}</span>}
    </div>
  );
}
