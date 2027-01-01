import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { zbiorPrzykladowy } from "@/dane/przyklady";
import { utworzWarstwe } from "@/dane/warstwa";
import { Wieczor } from "@/ekrany/Wieczor";
import { WierszWieczoru } from "@/komponenty/WierszWieczoru";

vi.mock("next/navigation", () => ({ useRouter: () => ({}), usePathname: () => "/milonga", useSearchParams: () => new URLSearchParams() }));

const wieczory = zbiorPrzykladowy.wieczory.map((w, i) => (i === 0 ? { ...w, stan: "odwolany" as const } : w));
const odwolany = utworzWarstwe({ ...zbiorPrzykladowy, wieczory }, "2027-01-05").pobierzWieczory()[0];

describe("odwołany wieczór (wpis testowy, w danych pokazu go nie ma)", () => {
  it("zostaje na liście ze słowem „odwołane”, bez godziny i ceny", () => {
    const html = renderToStaticMarkup(<WierszWieczoru wieczor={odwolany} />);
    expect(html).toContain("odwołane");
    expect(html).not.toContain("19:00");
    expect(html).not.toContain("25\u00a0zł");
  });

  it("na karcie wieczoru nie zaprasza do tańca", () => {
    const html = renderToStaticMarkup(<Wieczor wieczor={odwolany} />);
    expect(html).toContain("Odwołane");
    expect(html).not.toContain("Kto gra");
  });
});
