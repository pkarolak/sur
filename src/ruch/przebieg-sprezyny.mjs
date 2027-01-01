/**
 * Sprężyna z tłumieniem policzona wprost ze wzoru, klatka po klatce. Masa wynosi 1, czas jest w sekundach.
 * Plik jest w czystym JavaScripcie, bo tę samą krzywą liczy też `scripts/tokeny.mjs`.
 *
 * @param {{ od: number, cel: number, predkosc?: number, sztywnosc: number, tlumienie: number, dokladnosc?: number }} o
 * @returns {{ wartosci: number[], czas: number }}
 */
export function przebiegSprezyny({ od, cel, predkosc = 0, sztywnosc, tlumienie, dokladnosc = 0.5 }) {
  const x0 = od - cel;
  const w0 = Math.sqrt(sztywnosc);
  const z = Math.min(tlumienie / (2 * w0), 1);
  const wd = w0 * Math.sqrt(1 - z * z);
  const odchylenie = (t) => {
    const zanik = Math.exp(-z * w0 * t);
    if (wd < 0.001) return zanik * (x0 + (predkosc + w0 * x0) * t);
    return zanik * (x0 * Math.cos(wd * t) + ((predkosc + z * w0 * x0) / wd) * Math.sin(wd * t));
  };
  const KLATKA = 1 / 60;
  const wartosci = [od];
  let spokojne = 0;
  for (let i = 1; i < 90 && spokojne < 4; i++) {
    const x = odchylenie(i * KLATKA);
    spokojne = Math.abs(x) < dokladnosc ? spokojne + 1 : 0;
    wartosci.push(cel + x);
  }
  wartosci[wartosci.length - 1] = cel;
  return { wartosci, czas: (wartosci.length - 1) * KLATKA * 1000 };
}
