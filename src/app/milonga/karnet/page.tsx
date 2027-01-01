import type { Metadata } from "next";
import { Karnet } from "@/ekrany/Karnet";

export const metadata: Metadata = { title: "Karnet na milongę" };

export default function Strona() {
  return <Karnet />;
}
