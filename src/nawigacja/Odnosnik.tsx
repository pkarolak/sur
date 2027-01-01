"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition, type ComponentProps } from "react";
import { przejdz } from "./przejscia";
import { przygotujWejscie } from "./stan";
import { czyKarta, czyPoczatekZakladki } from "./zakladki";

/** Odnośnik do innego ekranu. Rysunek z dotkniętego wiersza przechodzi w duży rysunek nowego ekranu. */
export function Odnosnik({ href, onClick, ...reszta }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  const [czeka, zacznij] = useTransition();
  return (
    <Link
      {...reszta}
      href={href}
      data-czeka={czeka || undefined}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const sciezka = new URL(href, location.href).pathname;
        if (sciezka === location.pathname) return;
        e.preventDefault();
        const rysunek = e.currentTarget.closest("li, [data-wiersz]")?.querySelector<HTMLElement>("[data-wspolny]");
        przygotujWejscie(href);
        const nawiguj = () => zacznij(() => router.push(href));
        if (czyPoczatekZakladki(sciezka)) return nawiguj();
        przejdz("wglab", nawiguj, {
          klucz: rysunek?.dataset.wspolny,
          karta: czyKarta(sciezka),
        });
      }}
    />
  );
}
