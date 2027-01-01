import type { Produkt, WypiekWidok } from "@/dane";
import { Etykiety } from "./Etykiety";
import { Rysunek } from "./Rysunek";
import { Serduszko } from "./Serduszko";
import { WierszOferty } from "./WierszOferty";

/**
 * Pod nazwą stoi jedna rzecz: „brak” albo LIMIT, potem godzina, potem jednostka. Reszta jest na stronie produktu.
 * Na liście na jutro i w dzień wolny (`zeStanem={false}`) dzisiejszy brak nic nie znaczy.
 */
export function WierszProduktu({ produkt, wypiek, notatka, zeStanem = true }: {
  produkt: Produkt;
  wypiek?: Omit<WypiekWidok, "produkt">;
  /** Ważniejsza od reszty, np. „sklep zamknięty” w Ulubionych. */
  notatka?: string;
  zeStanem?: boolean;
}) {
  const brak = zeStanem && !produkt.dostepny;
  const oznaczenie = brak || notatka ? undefined : wypiek?.oznaczenie;
  return (
    <WierszOferty
      href={`/sklep/${produkt.id}`}
      obraz={<Rysunek wpis={produkt.id} przygaszony={brak} />}
      nazwa={produkt.nazwa}
      etykiety={oznaczenie && <Etykiety oznaczenie={oznaczenie} />}
      dopisek={notatka ?? (brak ? "brak" : oznaczenie ? undefined : (wypiek?.uwaga ?? produkt.jednostka))}
      cena={produkt.cena}
      serce={<Serduszko typ="produkt" id={produkt.id} nazwa={produkt.nazwa} />}
      nieMa={brak ? "brak" : undefined}
    />
  );
}
