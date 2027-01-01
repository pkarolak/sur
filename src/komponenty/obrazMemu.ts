import type { Mem } from "@/dane";

/** Jak przy zdjęciach dań: strona jest eksportem statycznym, a rozmiary są gotowe w repozytorium. */
export function obrazMemu({ plik, szerokosc, wysokosc }: Mem["obraz"], sizes: string) {
  const adres = (w: number) => `/zdjecia/memy/${plik}-${w}.webp`;
  return { src: adres(1024), srcSet: [640, 1024].map((w) => `${adres(w)} ${w}w`).join(", "), sizes, width: szerokosc, height: wysokosc };
}
