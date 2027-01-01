import type { Metadata } from "next";
import { Prywatnosc } from "@/ekrany/Prywatnosc";

export const metadata: Metadata = { title: "Polityka prywatności" };

export default function Strona() {
  return <Prywatnosc />;
}
