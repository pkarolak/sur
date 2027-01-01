import type { Danie } from "@/dane";
import s from "./ZdjecieDania.module.css";

/** Te same szerokości i proporcje 4:3 zapisuje `scripts/zdjecia.mjs`. */
const SZEROKOSCI = [320, 480, 960];

const adres = (plik: string, szerokosc: number) => `/zdjecia/dania/${plik}-${szerokosc}.webp`;

/** Kwadratowa miniatura w wierszu albo duże zdjęcie nad nazwą. Miniatura stoi przy nazwie, więc czytnik ją pomija. */
export function ZdjecieDania({ danie, duze = false }: { danie: Danie; duze?: boolean }) {
  if (!danie.zdjecie) return null;
  const { plik, alt, kadr = 50 } = danie.zdjecie;
  return (
    // Strona jest eksportem statycznym, więc rozmiary są gotowe w repozytorium, a next/image nic by tu nie dodał.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={duze ? s.duze : s.miniatura}
      src={adres(plik, duze ? 960 : 320)}
      srcSet={SZEROKOSCI.map((w) => `${adres(plik, w)} ${w}w`).join(", ")}
      sizes={duze ? "(min-width: 560px) 480px, 100vw" : "102px"}
      width={960}
      height={720}
      // Duże zdjęcie ma pod spodem miniaturę z listy, więc przejście nie zaczyna się od pustego pola.
      style={{ objectPosition: `${kadr}% 50%`, backgroundImage: duze ? `url(${adres(plik, 320)})` : undefined }}
      alt={duze ? alt : ""}
      loading={duze ? "eager" : "lazy"}
      fetchPriority={duze ? "high" : undefined}
      decoding="async"
      data-wspolny={`danie-${danie.id}`}
      data-duzy={duze || undefined}
    />
  );
}
