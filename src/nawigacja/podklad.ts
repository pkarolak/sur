/**
 * Ekran leżący pod kartą, widoczny, gdy gość ściąga ją w dół. To kopia z chwili otwarcia karty,
 * bo router trzyma w dokumencie tylko jeden ekran. Do dokumentu trafia dopiero na czas ciągnięcia.
 */
const kopie = new Map<number, { ekran: HTMLElement; przewiniecie: number }>();
let widoczny: HTMLElement | null = null;

const kolumna = () => document.querySelector<HTMLElement>(".kolumna");

export function zapamietajPodklad(glebokosc: number) {
  const ekran = kolumna()?.cloneNode(true) as HTMLElement | undefined;
  if (!ekran) return;
  ekran.querySelectorAll("dialog, script").forEach((e) => e.remove());
  ekran.querySelectorAll("[id], [data-wspolny]").forEach((e) => {
    e.removeAttribute("id");
    e.removeAttribute("data-wspolny");
  });
  kopie.set(glebokosc, { ekran, przewiniecie: window.scrollY });
}

export function pokazPodklad(glebokosc: number) {
  if (!widoczny) {
    widoczny = document.createElement("div");
    widoczny.className = "pod-karta";
    widoczny.inert = true;
    widoczny.ariaHidden = "true";
    const kopia = kopie.get(glebokosc);
    if (kopia) widoczny.append(kopia.ekran);
    kolumna()?.before(widoczny);
    widoczny.scrollTop = kopia?.przewiniecie ?? 0;
  }
  return widoczny;
}

export function schowajPodklad() {
  widoczny?.remove();
  widoczny = null;
}
