"use client";

import { BreadIcon, ForkKnifeIcon, PlantIcon, VinylRecordIcon, type Icon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { przejdz, spokojnyRuch } from "@/nawigacja/przejscia";
import { przygotujPowrotNaPoczatek, przygotujZakladke, useNawigacja } from "@/nawigacja/stan";
import { ZAKLADKI, zakladkaAdresu, type IdZakladki } from "@/nawigacja/zakladki";
import s from "./PasekZakladek.module.css";

const IKONY: Record<IdZakladki, Icon> = {
  restauracja: ForkKnifeIcon,
  sklep: BreadIcon,
  gospodarstwo: PlantIcon,
  milonga: VinylRecordIcon,
};

export function PasekZakladek() {
  const sciezka = usePathname();
  const router = useRouter();
  const { zakladka, ostatnie } = useNawigacja();
  if (sciezka.startsWith("/zespol")) return null;
  const aktywna = zakladkaAdresu(sciezka) ?? zakladka;

  return (
    <nav className={s.pasek} aria-label="Zakładki">
      <ul className={s.lista}>
        {ZAKLADKI.map(({ id, nazwa, href }) => {
          const jest = id === aktywna;
          const Ikona = IKONY[id];
          return (
            <li key={id} className={s.pole}>
              <Link
                href={jest ? href : ostatnie[id]}
                scroll={false}
                className={s.zakladka}
                aria-current={jest ? "page" : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  if (!jest) {
                    przygotujZakladke(id);
                    przejdz("zakladka", () => router.push(ostatnie[id], { scroll: false }));
                  } else if (sciezka === href) {
                    window.scrollTo({ top: 0, behavior: spokojnyRuch() ? "instant" : "smooth" });
                  } else {
                    przygotujPowrotNaPoczatek();
                    przejdz("wstecz", () => router.push(href, { scroll: false }));
                  }
                }}
              >
                <Ikona size={24} weight={jest ? "fill" : "regular"} aria-hidden="true" />
                <span>{nazwa}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
