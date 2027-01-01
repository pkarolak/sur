import type { Osoba } from "@/dane";
import { t } from "@/typografia";
import s from "./Wiadomosc.module.css";

/** Imię stoi obok, więc czytnik pomija zdjęcie i inicjał. */
const Awatar = ({ osoba }: { osoba: Osoba }) =>
  osoba.zdjecie ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={s.awatar} src={`/zdjecia/osoby/${osoba.zdjecie}.webp`} width={40} height={40} alt="" />
  ) : (
    <span className={s.awatar} aria-hidden="true">{[...osoba.imie][0]}</span>
  );

/** Kilka zdań od osoby z zespołu, jak przychodząca wiadomość. */
export const Wiadomosc = ({ autor, tresc }: { autor: Osoba; tresc: string }) => (
  <figure className={s.wiadomosc}>
    <figcaption className={s.imie}>{autor.imie}</figcaption>
    <Awatar osoba={autor} />
    <blockquote className={s.dymek}>{t(tresc)}</blockquote>
  </figure>
);
