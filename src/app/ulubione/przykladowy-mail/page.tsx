import type { Metadata } from "next";
import { PrzykladowyMail } from "@/ekrany/PrzykladowyMail";

export const metadata: Metadata = { title: "Przykładowy mail" };

export default function Strona() {
  return <PrzykladowyMail />;
}
