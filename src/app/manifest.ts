import type { MetadataRoute } from "next";
import { TLO_EKRANU } from "@/style/tlo-ekranu";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Południe, wersja pokazowa",
    short_name: "Południe",
    lang: "pl",
    start_url: "/",
    display: "standalone",
    background_color: TLO_EKRANU.jasny,
    theme_color: TLO_EKRANU.jasny,
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
