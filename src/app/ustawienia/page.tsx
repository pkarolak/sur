import type { Metadata } from "next";
import { Ustawienia } from "@/ekrany/Ustawienia";

export const metadata: Metadata = { title: "Ustawienia" };

export default function Strona() {
  return <Ustawienia />;
}
