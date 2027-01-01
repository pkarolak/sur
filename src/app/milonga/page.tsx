import type { Metadata } from "next";
import { Milonga } from "@/ekrany/Milonga";

export const metadata: Metadata = { title: "Milonga" };

export default function Strona() {
  return <Milonga />;
}
