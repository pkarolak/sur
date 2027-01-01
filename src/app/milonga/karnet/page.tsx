import type { Metadata } from "next";
import { Karnet } from "@/ekrany/Karnet";

export const metadata: Metadata = { title: "Karnet milongowy" };

export default function Strona() {
  return <Karnet />;
}
