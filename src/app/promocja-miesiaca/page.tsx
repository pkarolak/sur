import type { Metadata } from "next";
import { Promocja } from "@/ekrany/Promocja";

export const metadata: Metadata = { title: "Promocja miesiąca" };

export default function Strona() {
  return <Promocja />;
}
