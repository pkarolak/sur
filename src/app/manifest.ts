import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Południe, wersja pokazowa",
    short_name: "Południe",
    lang: "pl",
    start_url: "/restauracja",
    display: "standalone",
    background_color: "#f5f6f4",
    theme_color: "#f5f6f4",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
