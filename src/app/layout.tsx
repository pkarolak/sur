import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Dymek } from "@/komponenty/Dymek";
import { Soczewka } from "@/komponenty/Soczewka";
import { PasekZakladek } from "@/komponenty/PasekZakladek";
import { SledzenieEkranow } from "@/nawigacja/SledzenieEkranow";
import "@/style/globalne.css";

export const metadata: Metadata = {
  title: { default: "Południe, wersja pokazowa", template: "%s · Południe" },
  description: "Kuchnia, piekarnia, gospodarstwo i sobotnie milongi na poznańskich Jeżycach. Wersja pokazowa z danymi przykładowymi.",
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
  appleWebApp: { title: "Południe", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f6f4",
};

export default function Uklad({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <head>
        {/* Zwykłe znaczniki, bo `metadata` dopisałoby do obrazka adres localhost. */}
        <meta property="og:title" content="Południe, wersja pokazowa" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <a href="#tresc" className="pomin">Przejdź do treści</a>
        <SledzenieEkranow />
        <div className="kolumna">{children}</div>
        <PasekZakladek />
        <Dymek />
        <Soczewka />
      </body>
    </html>
  );
}
