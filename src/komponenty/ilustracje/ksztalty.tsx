import type { ReactNode } from "react";

/**
 * Własne rysunki w stylu wycinanki, każdy w polu 96 × 96. Wspólne zasady: bez konturu, światło
 * z lewej, cień z prawej i od dołu jako drugi płaski kształt, najwyżej jeden drobny szczegół.
 */

const k = (nazwa: string) => `var(--kolor-ilustracja-${nazwa})`;
const z = (n: number) => Math.round(n * 100) / 100;

/** Zamknięty kształt o falistym brzegu: liście sałaty i kolendry. */
function falbanka(cx: number, cy: number, promien: number, liczba: number, fala: number, obrot = 0): string {
  const punkt = (kat: number, r: number) => `${z(cx + Math.cos(kat) * r)} ${z(cy + Math.sin(kat) * r)}`;
  const krok = (Math.PI * 2) / liczba;
  let d = `M${punkt(obrot, promien)}`;
  for (let i = 0; i < liczba; i++) {
    const od = obrot + i * krok;
    d += `Q${punkt(od + krok / 2, promien + fala * 2)} ${punkt(od + krok, promien)}`;
  }
  return `${d}Z`;
}

/** Półksiężyc ciasta z karbowanym brzegiem. */
function pierog(promien: number, liczba: number, fala: number): string {
  const punkt = (kat: number, r: number) => `${z(Math.cos(kat) * r)} ${z(Math.sin(kat) * r)}`;
  const krok = Math.PI / liczba;
  let d = `M${punkt(Math.PI, promien)}`;
  for (let i = 0; i < liczba; i++) {
    const od = Math.PI + i * krok;
    d += `Q${punkt(od + krok / 2, promien + fala * 2)} ${punkt(od + krok, promien)}`;
  }
  return `${d}Q0 ${z(promien * 0.42)} ${punkt(Math.PI, promien)}Z`;
}

function spirala(promien: number, obroty: number): string {
  const kroki = Math.round(obroty * 20);
  return Array.from({ length: kroki + 1 }, (_, i) => {
    const r = (promien * i) / kroki;
    const kat = (i / kroki) * obroty * Math.PI * 2;
    return `${i ? "L" : "M"}${z(Math.cos(kat) * r)} ${z(Math.sin(kat) * r)}`;
  }).join("");
}

/** Prawe połówki liści. Lewa jest ich odbiciem w jaśniejszym kolorze. */
const RUKOLA = "M0 -42C8 -41 15 -36 16 -28C18 -19 15 -12 8 -9C11 -5 15 -4 21 -7C22 1 15 8 7 7C9 11 13 13 19 12C18 20 11 25 4 22C3 29 2.500 35 2 42H0Z";
const SZPINAK = "M0 -37C10 -29 19 -15 20 0C20 13 14 21 4 20C3 27 2.500 34 2 42H0Z";

const Lisc = ({ d, x, y, kat, skala = 1, jasny = "lisc", ciemny = "lisc-ciemny" }: {
  d: string; x: number; y: number; kat: number; skala?: number; jasny?: string; ciemny?: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${kat}) scale(${skala})`}>
    <path d={d} transform="scale(-1 1)" fill={k(jasny)} />
    <path d={d} fill={k(ciemny)} />
  </g>
);

const Kolendra = ({ x, y, r, kat = 0, kolor }: { x: number; y: number; r: number; kat?: number; kolor: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${kat})`} fill={k(kolor)}>
    <path d={falbanka(-r * 0.78, 0, r * 0.56, 5, r * 0.14, 0.4)} />
    <path d={falbanka(r * 0.78, 0, r * 0.56, 5, r * 0.14, 1)} />
    <path d={falbanka(0, -r * 0.72, r * 0.66, 5, r * 0.15, -0.3)} />
    <circle r={r * 0.5} />
  </g>
);

const Bochenek = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M10 56C10 34 26 22 48 22C70 22 86 34 86 56C86 70 78 76 66 76H30C18 76 10 70 10 56Z" fill={k("skorka-ciemna")} />
    <path d="M10 56C10 34 26 22 48 22C63 22 74 28 79 38C80 56 66 68 44 68C30 68 18 66 12 64C11 62 10 59 10 56Z" fill={k("skorka")} />
    <g fill={k("miekisz")}>
      <path d="M24 53C22 43 26 34 33 30C36 38 33 47 24 53Z" />
      <path d="M41 55C38 44 42 33 50 28C54 38 51 48 41 55Z" />
      <path d="M59 54C57 44 60 35 67 31C71 39 68 48 59 54Z" />
    </g>
  </g>
);

const Cynamonka = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="3" r="22" fill={k("skorka")} />
    <circle r="22" fill={k("ciasto")} />
    <path d={spirala(16, 2.25)} stroke={k("skorka-ciemna")} strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </g>
);

/** Papierowa torba ze słońcem. Zawartość wystaje zza górnego brzegu. */
const Torba = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <path d="M22 42L28 38L34 42L40 38L46 42L52 38L58 42L64 38L70 42L75 39L72 88H25Z" fill={k("papier")} />
    <path d="M75 39L72 88H60L62 39.500L64 38L70 42Z" fill={k("papier-cien")} />
    <path d="M34 72a8.500 8.500 0 0 1 17 0Z" fill={k("czerwien")} />
    <path d="M42.500 60V56.500M34.500 63.500L32 61M50.500 63.500L53 61" stroke={k("czerwien")} strokeWidth="2" strokeLinecap="round" />
  </>
);

const Sloik = ({ x, y, wysokosc, kolor, cien }: { x: number; y: number; wysokosc: number; kolor: string; cien: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="32" height={wysokosc} rx="6" fill={k(kolor)} />
    <path d={`M24 0H26Q32 0 32 6V${wysokosc - 6}Q32 ${wysokosc} 26 ${wysokosc}H24Z`} fill={k(cien)} />
    <rect x="2" y="-9" width="28" height="9" rx="2.500" fill={k("papier-cien")} />
    <rect y={wysokosc * 0.36} width="32" height="17" fill={k("krem")} />
    <path d={`M7 ${z(wysokosc * 0.36 + 8.5)}H20`} stroke={k("papier-cien")} strokeWidth="2.500" strokeLinecap="round" />
  </g>
);

export const KSZTALTY = {
  rukola: (
    <>
      <Lisc d={RUKOLA} x={30} y={52} kat={-24} skala={0.84} />
      <Lisc d={RUKOLA} x={60} y={48} kat={16} skala={0.98} jasny="lisc-jasny" ciemny="lisc" />
    </>
  ),
  salata: (
    <>
      <path d={falbanka(48, 45, 34, 11, 4, 0.15)} fill={k("lisc-ciemny")} />
      <path d={falbanka(48, 52, 27, 9, 3.800, 0.35)} fill={k("lisc")} />
      <path d={falbanka(48, 60, 19, 7, 3.400, 0.22)} fill={k("lisc-jasny")} />
      <path d="M48 84V52M48 76L36 60M48 76L60 60" stroke={k("krem")} strokeWidth="3" strokeLinecap="round" fill="none" />
    </>
  ),
  dymka: (
    <>
      <g strokeWidth="6.500" strokeLinecap="round" fill="none">
        <path d="M41 62C39 44 32 28 21 16" stroke={k("lisc")} />
        <path d="M46 62C46 42 44 26 40 9" stroke={k("lisc-ciemny")} />
        <path d="M51 62C52 42 55 26 61 11" stroke={k("lisc")} />
        <path d="M56 62C59 48 67 34 78 25" stroke={k("lisc-ciemny")} />
      </g>
      <g fill={k("krem")}>
        <path d="M37 60H44L45 73C46 82 32 82 34 73Z" />
        <path d="M53 60H60L63 73C65 82 51 82 52 73Z" />
      </g>
      <path d="M44 60H53L55 76C56 87 41 87 42 76Z" fill={k("papier")} />
      <rect x="35" y="53" width="27" height="7" rx="2" fill={k("czerwien")} />
    </>
  ),
  kolendra: (
    <>
      <path d="M47 90C47 72 40 58 27 48M47 90C48 66 49 48 50 30M47 90C50 74 59 64 71 56" stroke={k("lisc-ciemny")} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Kolendra x={25} y={45} r={13} kat={-24} kolor="lisc" />
      <Kolendra x={73} y={53} r={13} kat={28} kolor="lisc" />
      <Kolendra x={50} y={28} r={16} kolor="lisc-ciemny" />
    </>
  ),
  szpinak: (
    <>
      <Lisc d={SZPINAK} x={29} y={54} kat={-30} skala={0.86} />
      <Lisc d={SZPINAK} x={67} y={54} kat={30} skala={0.86} />
      <Lisc d={SZPINAK} x={48} y={47} kat={0} skala={1.04} jasny="lisc-jasny" ciemny="lisc" />
    </>
  ),
  cukinia: (
    <>
      <g transform="rotate(-36 46 42)">
        <rect x="6" y="28" width="74" height="28" rx="14" fill={k("lisc-ciemny")} />
        <path d="M20 28H66C74 28 80 34 80 42H6C6 34 12 28 20 28Z" fill={k("lisc")} />
        <path d="M78 36H88Q91 36 91 42Q91 48 88 48H78Z" fill={k("lisc-jasny")} />
      </g>
      <circle cx="66" cy="68" r="18" fill={k("lisc-ciemny")} />
      <circle cx="66" cy="68" r="14.500" fill={k("krem")} />
      <g fill={k("miekisz")}>
        {[0, 72, 144, 216, 288].map((kat) => (
          <ellipse key={kat} cx="66" cy="60.500" rx="1.800" ry="3.200" transform={`rotate(${kat} 66 68)`} />
        ))}
      </g>
    </>
  ),
  "chleb-poludniowy": <Bochenek />,
  "chleb-zytni": (
    <>
      <path d="M30 26H68C80 26 86 32 86 41C86 46 84 49 82 50V70C82 74 80 76 76 76H30Z" fill={k("skorka-ciemna")} />
      <path d="M58 32L64 42M71 33L77 42" stroke={k("skorka")} strokeWidth="4" strokeLinecap="round" />
      <path d="M10 42C10 31 19 26 30 26C41 26 50 31 50 42C50 47 48 49 46 50V70C46 74 44 76 40 76H20C16 76 14 74 14 70V50C12 49 10 47 10 42Z" fill={k("skorka")} />
      <path d="M15 42C15 35 21 31 30 31C39 31 45 35 45 42C45 46 43 47 41 48V68C41 70 40 71 38 71H22C20 71 19 70 19 68V48C17 47 15 46 15 42Z" fill={k("miekisz")} />
      <g fill={k("ciasto")}>
        <circle cx="26" cy="42" r="2" /><circle cx="35" cy="47" r="2" /><circle cx="27" cy="56" r="2" /><circle cx="34" cy="63" r="2" />
      </g>
    </>
  ),
  cynamonki: (
    <>
      <Cynamonka x={33} y={35} s={0.98} />
      <Cynamonka x={62} y={60} s={1.1} />
    </>
  ),
  fokaccia: (
    <g transform="rotate(-8 48 48)">
      <rect x="13" y="27" width="70" height="48" rx="15" fill={k("skorka")} />
      <rect x="13" y="22" width="70" height="48" rx="15" fill={k("ciasto")} />
      <g fill={k("miekisz")}>
        {[[28, 34], [48, 32], [68, 35], [38, 46], [58, 47], [27, 58], [48, 60], [69, 58]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="5" ry="3.800" />
        ))}
      </g>
      <g fill={k("czerwien")}>
        <circle cx="38" cy="36" r="3.600" /><circle cx="68" cy="47" r="3.600" /><circle cx="37" cy="57" r="3.600" />
      </g>
      <path d="M55 37L61 41M25 45L30 49M56 54L61 57" stroke={k("lisc-ciemny")} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  chachalki: (
    <g transform="rotate(-20 48 48)">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${21 + i * 18} 48)`}>
          <ellipse cy="3" rx="13" ry="20" transform="rotate(28)" fill={k("skorka-ciemna")} />
          <ellipse rx="13" ry="20" transform="rotate(28)" fill={k(i % 2 ? "ciasto" : "skorka")} />
          <path d="M-4 -10C-7 -4 -8 3 -7 9" stroke={k("miekisz")} strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </g>
  ),
  tytka: (
    <Torba>
      <Lisc d={SZPINAK} x={37} y={31} kat={-12} skala={0.68} />
      <Lisc d={RUKOLA} x={62} y={34} kat={16} skala={0.64} jasny="lisc-jasny" ciemny="lisc" />
      <circle cx="49" cy="37" r="9" fill={k("czerwien")} />
    </Torba>
  ),
  hummus: (
    <>
      <circle cx="48" cy="52" r="36" fill={k("papier-cien")} />
      <circle cx="48" cy="47" r="36" fill={k("krem")} />
      <circle cx="48" cy="47" r="28" fill={k("miekisz")} />
      <path d={spirala(19, 1.7)} transform="translate(48 47) rotate(70)" stroke={k("ciasto")} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g fill={k("czerwien")}>
        <circle cx="33" cy="36" r="2.600" /><circle cx="44" cy="66" r="2.600" /><circle cx="66" cy="40" r="2.600" />
      </g>
    </>
  ),
  sloiki: (
    <>
      <Sloik x={14} y={34} wysokosc={48} kolor="czerwien" cien="cegla" />
      <Sloik x={51} y={24} wysokosc={58} kolor="ciasto" cien="skorka" />
    </>
  ),
  empanady: (
    <>
      <g transform="translate(41 46) rotate(-16)">
        <path d={pierog(29, 9, 2.800)} transform="translate(0 3)" fill={k("skorka-ciemna")} />
        <path d={pierog(29, 9, 2.800)} fill={k("skorka")} />
      </g>
      <g transform="translate(56 73) rotate(8)">
        <path d={pierog(31, 9, 3)} transform="translate(0 3)" fill={k("skorka")} />
        <path d={pierog(31, 9, 3)} fill={k("ciasto")} />
        <path d={pierog(22, 1, 6)} transform="translate(0 1)" fill={k("miekisz")} />
      </g>
    </>
  ),
  "tytka-na-piatek": (
    <Torba>
      <Bochenek x={17} y={1} s={0.58} />
      <Cynamonka x={31} y={32} s={0.62} />
    </Torba>
  ),
  salatka: (
    <>
      <circle cx="48" cy="52" r="42" fill={k("papier-cien")} />
      <circle cx="48" cy="48" r="42" fill={k("krem")} />
      <circle cx="48" cy="48" r="33" fill={k("papier")} />
      <Lisc d={RUKOLA} x={38} y={48} kat={-64} skala={0.58} />
      <Lisc d={RUKOLA} x={58} y={52} kat={118} skala={0.58} />
      <Lisc d={RUKOLA} x={48} y={41} kat={22} skala={0.6} jasny="lisc-jasny" ciemny="lisc" />
      <Lisc d={RUKOLA} x={47} y={60} kat={-150} skala={0.5} jasny="lisc-jasny" ciemny="lisc" />
      <g fill={k("miekisz")}>
        <path d="M28 40C34 32 44 32 48 38C42 44 34 45 28 40Z" />
        <path d="M50 62C56 54 66 54 70 60C64 66 56 67 50 62Z" />
      </g>
      <g fill={k("skorka")}>
        <circle cx="61" cy="39" r="4" /><circle cx="36" cy="60" r="4" /><circle cx="50" cy="51" r="4" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type NazwaRysunku = keyof typeof KSZTALTY;
