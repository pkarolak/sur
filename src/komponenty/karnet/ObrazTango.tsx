import type { ReactNode } from "react";
import { naPlanie } from "../plan";
import s from "./ObrazTango.module.css";

const k = (nazwa: string) => `var(--kolor-${nazwa})`;

const OKNA_LEWE = [[-82, 176], [-58, 176], [-82, 204], [-34, 204], [-58, 232], [2, 196], [26, 196], [2, 224], [26, 252], [50, 224]];
const OKNA_PRAWE = [[310, 186], [334, 186], [310, 214], [334, 242], [286, 242], [378, 168], [402, 196], [378, 224], [426, 168], [426, 224]];
const GWIAZDY = [[-70, 104], [-26, 128], [24, 98], [56, 146], [304, 92], [336, 130], [384, 96], [430, 118], [-112, 120], [470, 70]];

/** Dwie girlandy krzyżują się nad głowami pary. Lampki wiszą na łuku, więc ich położenie liczymy z tej samej krzywej. */
const girlanda = (od: [number, number], srodek: [number, number], koniec: [number, number], ile: number) => ({
  d: `M${od}Q${srodek} ${koniec}`,
  lampki: Array.from({ length: ile }, (_, i) => {
    const u = (i + 0.5) / ile;
    return [0, 1].map((o) => Math.round(((1 - u) ** 2 * od[o] + 2 * u * (1 - u) * srodek[o] + u ** 2 * koniec[o]) * 10) / 10);
  }),
});
const PIERWSZA = girlanda([-160, 84], [150, 34], [520, -50], 17);
const DRUGA = girlanda([-160, -50], [210, 34], [520, 84], 17);

const Girlanda = ({ g }: { g: typeof PIERWSZA }) => (
  <>
    <path d={g.d} stroke={k("ilustracja-lisc-jasny")} strokeWidth="1.5" fill="none" />
    <g fill={k("ilustracja-miekisz")}>
      {g.lampki.map(([x, y]) => <circle key={x} cx={x} cy={y + 6} r="5" />)}
    </g>
  </>
);

const Dodatek = ({ jest, children }: { jest: boolean; children: ReactNode }) => (
  <g className={s.dodatek} data-jest={jest || undefined}>{children}</g>
);

const Plan = ({ plan, children }: { plan?: string; children: ReactNode }) => (
  <svg viewBox="0 0 360 380" {...naPlanie(plan)}>{children}</svg>
);

/**
 * Własna ilustracja karnetu. Para tańczy od początku, a każde wejście coś dokłada: lampki, okna,
 * drugą girlandę, gwiazdy, na końcu bandoneon i światło na parkiecie.
 * Ma pięć planów: niebo z księżycem, miasto, girlandy, parkiet z parą i bandoneon.
 * Scena jest narysowana szerzej niż kadr, żeby na każdym ekranie sięgała brzegów.
 */
export const ObrazTango = ({ wejscia }: { wejscia: number }) => (
  <div className={s.obraz} aria-hidden="true">
    <Plan plan="16%">
    <rect x="-400" y="-400" width="1160" height="700" fill={k("zielona-tlo")} />

    <Dodatek jest={wejscia >= 4}>
      <g fill={k("ilustracja-krem")}>
        {GWIAZDY.map(([x, y], i) => (
          <path key={x} d="M0 -6Q0.8 -0.8 6 0Q0.8 0.8 0 6Q-0.8 0.8 -6 0Q-0.8 -0.8 0 -6Z" transform={`translate(${x} ${y}) scale(${i % 3 ? 0.8 : 1.2})`} />
        ))}
      </g>
    </Dodatek>

    <circle cx="180" cy="172" r="112" fill={k("ilustracja-krem")} />
    </Plan>
    <Plan plan="9%">

    <g fill={k("ilustracja-lisc-ciemny")}>
      <path d="M-400 190H-96V300H-400ZM-96 164L-52 136L-8 164V300H-96ZM-8 184H76V300H-8Z" />
      <path d="M272 172H362V300H272ZM362 154L406 124L450 154V300H362ZM450 184H760V300H450Z" />
      <path d="M44 184V166H58V184ZM294 172V152H308V172Z" />
    </g>
    <g fill={k("zielona-tlo")}>
      {[...OKNA_LEWE, ...OKNA_PRAWE].map(([x, y]) => <rect key={`${x} ${y}`} x={x} y={y} width="12" height="16" rx="1.5" />)}
    </g>
    <Dodatek jest={wejscia >= 2}>
      <g fill={k("ilustracja-miekisz")}>
        {[...OKNA_LEWE, ...OKNA_PRAWE].map(([x, y]) => <rect key={`${x} ${y}`} x={x} y={y} width="12" height="16" rx="1.5" />)}
      </g>
    </Dodatek>

    </Plan>
    <Plan plan="3%">
    <Dodatek jest={wejscia >= 1}><Girlanda g={PIERWSZA} /></Dodatek>
    <Dodatek jest={wejscia >= 3}><Girlanda g={DRUGA} /></Dodatek>

    </Plan>
    <Plan>
    <rect x="-400" y="284" width="1160" height="500" fill={k("ilustracja-skorka")} />
    <Dodatek jest={wejscia >= 5}>
      <ellipse cx="190" cy="318" rx="168" ry="28" fill={k("ilustracja-ciasto")} />
    </Dodatek>

    {/* On: noga z tyłu, noga z przodu, marynarka, głowa */}
    <g fill={k("nocna-tlo")}>
      <path d="M130 200L160 206C150 240 124 276 100 310L84 302C100 268 118 236 130 200Z" />
      <path d="M82 299L101 311L95 319C84 320 74 314 70 306Z" />
      <path d="M134 200L172 202C172 240 170 276 168 308H151C148 274 142 240 134 200Z" />
      <path d="M150 304H169C176 308 184 311 187 318H150Z" />
      <path d="M146 108C133 113 126 126 125 144C124 168 127 190 129 214L175 216C180 188 184 158 182 132C180 114 166 104 156 105Z" />
    </g>
    <path d="M156 92H170V108C166 113 160 113 156 109Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M154 101L163 108L171 100L172 108L163 113L153 108Z" fill={k("ilustracja-krem")} />
    <path d="M154 80C154 66 166 60 175 63C183 66 185 76 183 86C181 96 174 101 167 99C159 97 154 90 154 80Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M152 92C146 76 152 58 168 57C178 56 186 62 185 70C176 68 168 70 165 77C163 84 160 92 152 92Z" fill={k("nocna-tlo")} />

    {/* Ona: nogi, suknia, głowa z kokiem */}
    <path d="M238 226C262 252 284 276 306 300L299 309C270 292 240 270 220 244Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M297 308L307 297L318 311L311 320C306 318 300 314 297 308Z" fill={k("ilustracja-cegla")} />
    <path d="M206 250H221C221 272 219 292 217 309H208C207 290 206 272 206 250Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M207 306H218L220 319H216L215 313C208 319 200 320 192 319C195 313 203 311 207 306Z" fill={k("ilustracja-cegla")} />
    <path d="M190 116C202 109 217 114 221 128C226 146 217 162 214 178C226 196 254 222 268 254C252 266 236 262 226 254C222 264 208 270 192 268C186 238 182 204 184 174C185 152 183 128 190 116Z" fill={k("ilustracja-czerwien")} />
    <path d="M214 178C226 196 254 222 268 254C262 259 256 261 250 262C242 232 226 204 208 186Z" fill={k("ilustracja-cegla")} />
    <path d="M194 100L206 98L209 116C204 121 197 120 193 117Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M186 90C185 78 193 71 202 73C210 75 213 83 211 92C209 101 202 106 195 104C189 102 186 97 186 90Z" fill={k("ilustracja-czerwien-jasna")} />
    <path d="M190 78C194 66 212 65 217 78C220 88 215 98 208 101C207 92 204 84 190 78Z" fill={k("ilustracja-skorka-ciemna")} />
    <circle cx="221" cy="82" r="8.500" fill={k("ilustracja-skorka-ciemna")} />
    <circle cx="213" cy="72" r="5" fill={k("ilustracja-czerwien")} />

    {/* Objęcie */}
    <path d="M212 132C204 112 172 103 145 113" stroke={k("ilustracja-czerwien-jasna")} strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M147 128C160 148 188 156 213 149" stroke={k("nocna-ozdoba")} strokeWidth="17" strokeLinecap="round" fill="none" />
    <path d="M214 149L219 147.500" stroke={k("ilustracja-krem")} strokeWidth="15" fill="none" />
    <path d="M222 140C229 139 232 144 230 149C228 154 222 155 219 153Z" fill={k("ilustracja-czerwien-jasna")} />
    </Plan>
    <Plan plan="-7%">
    <Dodatek jest={wejscia >= 5}>
    <g transform="translate(-8 4) rotate(-5 62 344)">
        <path d="M38 326L44 322L50 326L56 322L62 326L68 322L74 326L80 322L86 326V362L80 366L74 362L68 366L62 362L56 366L50 362L44 366L38 362Z" fill={k("ilustracja-krem")} />
        <path d="M44 322V366M50 326V362M56 322V366M62 326V362M68 322V366M74 326V362M80 322V366" stroke={k("ilustracja-papier-cien")} strokeWidth="1.500" />
        <rect x="20" y="320" width="19" height="48" rx="3" fill={k("nocna-tlo")} />
        <rect x="85" y="320" width="19" height="48" rx="3" fill={k("nocna-tlo")} />
        <g fill={k("ilustracja-miekisz")}>
          {[330, 339, 348, 357].map((y) => (
            <g key={y}>
              <circle cx="26" cy={y} r="2" /><circle cx="33" cy={y} r="2" />
              <circle cx="91" cy={y} r="2" /><circle cx="98" cy={y} r="2" />
            </g>
          ))}
        </g>
      </g>
    </Dodatek>
    </Plan>
  </div>
);
