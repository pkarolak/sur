import type { Metadata } from "next";
import { BrakEkranu } from "@/ekrany/BrakEkranu";

export const metadata: Metadata = { title: "Nie ma takiej strony" };

export default function NieMa() {
  return <BrakEkranu />;
}
