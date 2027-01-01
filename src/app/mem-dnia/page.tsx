import type { Metadata } from "next";
import { Memy } from "@/ekrany/Memy";

export const metadata: Metadata = { title: "Memy dnia" };

export default function Strona() {
  return <Memy />;
}
