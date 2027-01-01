import type { Metadata } from "next";
import { Zespol } from "@/ekrany/Zespol";

export const metadata: Metadata = { title: "Dla zespołu" };

export default function Strona() {
  return <Zespol />;
}
