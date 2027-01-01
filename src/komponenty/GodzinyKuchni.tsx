import type { GodzinyDnia } from "@/dane";
import { t, zakres } from "@/typografia";
import { Rozwijane } from "./Rozwijane";
import s from "./GodzinyKuchni.module.css";

/** Godziny kuchni w jednym wierszu. Przerwa jest małym statusem, a szczegóły wysuwają się po dotknięciu. */
export function GodzinyKuchni({ godziny, komunikat }: { godziny: GodzinyDnia; komunikat?: string }) {
  if (!godziny || godziny.zamkniete) return null;
  const { przedzialy, przerwa, powod } = godziny;
  return (
    <div className={s.godziny}>
      <p className={s.wiersz}>
        <span className={s.podpis}>Kuchnia</span>{" "}
        <span className={s.zakres}>{zakres(przedzialy[0].od, przedzialy.at(-1)!.do)}</span>
      </p>
      {komunikat ? (
        <Rozwijane className={s.status} przycisk={przerwa ? `Przerwa ${zakres(przerwa.od, przerwa.do)}` : "Ważne dziś"}>
          <p className={s.szczegoly}>{t(komunikat)}</p>
        </Rozwijane>
      ) : (
        powod && <span className={s.podpis}>{powod}</span>
      )}
    </div>
  );
}
