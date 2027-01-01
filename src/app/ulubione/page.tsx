import type { Metadata } from "next";
import { Ulubione } from "@/ekrany/Ulubione";

export const metadata: Metadata = { title: "Ulubione" };

export default function Strona() {
  return <Ulubione />;
}
