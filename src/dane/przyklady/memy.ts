import type { Mem } from "../typy";

/** Przykłady na czas pokazu: zdjęcia dań z Południa z dopisanym zdaniem. Usuwa się je razem z `public/zdjecia/memy/przyklady`. */
const przyklad = (ile: number, plik: string, alt: string, wysokosc = 768): Mem => ({
  id: `mem-${plik}`,
  autor: "emka",
  data: { za: -ile },
  obraz: { plik: `przyklady/${plik}`, alt, szerokosc: 1024, wysokosc },
});

export const PRZYKLADOWE_MEMY: Mem[] = [
  przyklad(1, "ciasto", "Ciasto ze śliwkami w formie. „Ja tylko wyrównam brzeg”"),
  przyklad(2, "empanady", "Blacha empanad. „12:14. Wszyscy na miejscach”"),
  przyklad(3, "placki", "Placek z cukinii i miseczka pomidorów. „Są pomidory, więc liczę to jako sałatkę”", 1365),
  przyklad(4, "knedle", "Cztery knedle na talerzu. „Na spółkę. Czyli trzy są moje”"),
  przyklad(5, "leniwe", "Talerz leniwych. „Leniwe. W końcu ktoś mnie rozumie”"),
  przyklad(6, "makaron", "Talerz makaronu z mięsem i oliwkami. „Miała być tylko zupa”", 1365),
];
