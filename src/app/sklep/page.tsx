import type { Metadata } from "next";
import { Sklep } from "@/ekrany/Sklep";

export const metadata: Metadata = { title: "Sklep i piekarnia" };

export default function Strona() {
  return <Sklep />;
}
