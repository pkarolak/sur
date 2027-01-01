import type { Metadata } from "next";
import { Klub } from "@/ekrany/Klub";

export const metadata: Metadata = { title: "Klub Południa" };

export default function Strona() {
  return <Klub />;
}
