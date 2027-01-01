import { naPlanie } from "./plan";
import { KSZTALTY, type NazwaRysunku } from "./ilustracje/ksztalty";
import s from "./Rysunek.module.css";

export type TloRysunku = "piec" | "pole" | "dom";

const RYSUNEK_WPISU: Record<string, [NazwaRysunku, TloRysunku]> = {
  "chleb-poludniowy": ["chleb-poludniowy", "piec"],
  "chleb-zytni": ["chleb-zytni", "piec"],
  cynamonki: ["cynamonki", "piec"],
  fokaccia: ["fokaccia", "piec"],
  chachalki: ["chachalki", "piec"],
  "rukola-peczek": ["rukola", "pole"],
  "salata-glowka": ["salata", "pole"],
  "tytka-z-pola": ["tytka", "pole"],
  hummus: ["hummus", "dom"],
  sloiki: ["sloiki", "dom"],
  "empanady-mrozone": ["empanady", "dom"],
  rukola: ["rukola", "pole"],
  salata: ["salata", "pole"],
  dymka: ["dymka", "pole"],
  kolendra: ["kolendra", "pole"],
  szpinak: ["szpinak", "pole"],
  cukinia: ["cukinia", "pole"],
};

export const Ksztalt = ({ nazwa, className, plan }: { nazwa: NazwaRysunku; className?: string; plan?: string }) => (
  <svg viewBox="0 0 96 96" className={className} {...naPlanie(plan)} aria-hidden="true">
    {KSZTALTY[nazwa]}
  </svg>
);

/** Rysunek produktu albo rośliny na barwnym tle. Jest ozdobą, więc czytnik go pomija. */
export function Rysunek({ wpis, duzy = false, przygaszony = false }: { wpis: string; duzy?: boolean; przygaszony?: boolean }) {
  const para = RYSUNEK_WPISU[wpis];
  if (!para) return null;
  const [nazwa, tlo] = para;
  return (
    <span
      className={`${s.rysunek} ${duzy ? s.duzy : ""} ${s[tlo]} ${przygaszony ? s.przygaszony : ""}`}
      data-wspolny={wpis}
      data-duzy={duzy || undefined}
    >
      <Ksztalt nazwa={nazwa} className={s.ksztalt} plan={duzy ? "10%" : undefined} />
    </span>
  );
}
