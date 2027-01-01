import type { Metadata } from "next";
import { Mem } from "@/ekrany/Mem";

export const metadata: Metadata = { title: "Mem dnia" };

export default function Strona() {
  return <Mem />;
}
