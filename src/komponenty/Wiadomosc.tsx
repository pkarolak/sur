import type { Osoba } from "@/dane";
import { t } from "@/typografia";
import s from "./Wiadomosc.module.css";

/** Imię stoi obok, więc czytnik pomija zdjęcie i inicjał. */
const Awatar = ({ osoba }: { osoba: Osoba }) =>
  osoba.zdjecie ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={s.awatar} src={`/zdjecia/osoby/${osoba.zdjecie}.webp`} width={56} height={56} alt="" />
  ) : (
    <span className={s.awatar} aria-hidden="true">{[...osoba.imie][0]}</span>
  );

/** Kilka zdań od osoby z zespołu. Zdjęcie i imię są w dymku pod tekstem, jak podpis pod listem. */
export const Wiadomosc = ({ autor, tresc }: { autor: Osoba; tresc: string }) => (
  <figure className={s.dymek}>
    <blockquote className={s.tresc}>{t(tresc)}</blockquote>
    <figcaption className={s.podpis}>
      <Awatar osoba={autor} />
      <span>{autor.imie}</span>
    </figcaption>
  </figure>
);
