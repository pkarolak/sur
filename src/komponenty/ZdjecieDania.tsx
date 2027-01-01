import type { Danie } from "@/dane";
import s from "./ZdjecieDania.module.css";

/** Te same szerokości i proporcje 4:3 zapisuje `scripts/zdjecia.mjs`. */
const SZEROKOSCI = [240, 480, 960];

const adres = (plik: string, szerokosc: number) => `/zdjecia/dania/${plik}-${szerokosc}.webp`;

/** Miniatura w wierszu albo duże zdjęcie nad nazwą. Miniatura stoi przy nazwie, więc czytnik ją pomija. */
export function ZdjecieDania({ danie, duze = false }: { danie: Danie; duze?: boolean }) {
  if (!danie.zdjecie) return null;
  const { plik, alt } = danie.zdjecie;
  return (
    // Strona jest eksportem statycznym, więc rozmiary są gotowe w repozytorium, a next/image nic by tu nie dodał.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={duze ? s.duze : s.miniatura}
      src={adres(plik, duze ? 960 : 240)}
      srcSet={SZEROKOSCI.map((w) => `${adres(plik, w)} ${w}w`).join(", ")}
      sizes={duze ? "(min-width: 560px) 480px, 100vw" : "76px"}
      width={960}
      height={720}
      alt={duze ? alt : ""}
      loading={duze ? "eager" : "lazy"}
      fetchPriority={duze ? "high" : undefined}
      decoding="async"
      data-wspolny={`danie-${danie.id}`}
      data-duzy={duze || undefined}
    />
  );
}
