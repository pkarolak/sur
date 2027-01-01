import type { Mem } from "@/dane";
import s from "./ObrazMemu.module.css";

const adres = (plik: string, szerokosc: number) => `/zdjecia/memy/${plik}-${szerokosc}.webp`;

/** Cały obrazek, bez kadrowania, bo podpis biegnie przy dolnej krawędzi. */
export function ObrazMemu({ obraz, duzy = false }: { obraz: Mem["obraz"]; duzy?: boolean }) {
  const { plik, alt, szerokosc, wysokosc } = obraz;
  return (
    // Jak przy zdjęciach dań: strona jest eksportem statycznym, a rozmiary są gotowe w repozytorium.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={duzy ? s.duzy : s.kafel}
      src={adres(plik, 1024)}
      srcSet={[640, 1024].map((w) => `${adres(plik, w)} ${w}w`).join(", ")}
      sizes="(min-width: 768px) 600px, 100vw"
      width={szerokosc}
      height={wysokosc}
      alt={alt}
      loading={duzy ? "eager" : "lazy"}
      decoding="async"
      data-wspolny="mem-dnia"
      data-duzy={duzy || undefined}
    />
  );
}
