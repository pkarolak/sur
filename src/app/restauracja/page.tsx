import type { Metadata } from "next";
import { Restauracja } from "@/ekrany/Restauracja";

export const metadata: Metadata = { title: "Restauracja" };

export default function Strona() {
  return <Restauracja />;
}
