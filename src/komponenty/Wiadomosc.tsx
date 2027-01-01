import type { Osoba } from "@/dane";
import { t } from "@/typografia";
import s from "./Wiadomosc.module.css";

/** Imię stoi obok, więc czytnik pomija zdjęcie i inicjał. */
const Awatar = ({ osoba }: { osoba: Osoba }) =>
  osoba.zdjecie ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={s.awatar} src={`/zdjecia/osoby/${osoba.zdjecie}.webp`} width={64} height={64} alt="" />
  ) : (
    <span className={s.awatar} aria-hidden="true">{[...osoba.imie][0]}</span>
  );

/** Kilka zdań od osoby z zespołu, jak karteczka: najpierw treść, pod nią zdjęcie i podpis. */
export const Wiadomosc = ({ autor, tresc, zakonczenie }: { autor: Osoba; tresc: string; zakonczenie?: string }) => (
  <figure className={s.dymek}>
    <blockquote className={s.tresc}>{t(tresc)}</blockquote>
    <figcaption className={s.podpis}>
      <Awatar osoba={autor} />
      <div>
        {zakonczenie && <p className={s.zakonczenie}>{t(zakonczenie)}</p>}
        <p className={s.imie}>{autor.imie}</p>
      </div>
    </figcaption>
  </figure>
);
