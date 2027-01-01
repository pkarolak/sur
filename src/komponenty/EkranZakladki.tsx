import type { ReactNode } from "react";
import { Ekran } from "./Ekran";
import type { WyborStanu } from "./Przypis";
import { Stopka } from "./Stopka";

/** Początek zakładki: tytuł, treść i kontakt na dole. */
export const EkranZakladki = ({ tytul, nadtytul, obraz, stany, kuchniaZamknieta, children }: {
  tytul: string;
  nadtytul?: ReactNode;
  obraz?: ReactNode;
  stany?: WyborStanu;
  kuchniaZamknieta?: boolean;
  children: ReactNode;
}) => (
  <Ekran tytul={tytul} nadtytul={nadtytul} obraz={obraz} stany={stany}>
    {children}
    <Stopka kuchniaZamknieta={kuchniaZamknieta} />
  </Ekran>
);
