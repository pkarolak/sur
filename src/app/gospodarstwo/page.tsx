import type { Metadata } from "next";
import { Gospodarstwo } from "@/ekrany/Gospodarstwo";

export const metadata: Metadata = { title: "Gospodarstwo" };

export default function Strona() {
  return <Gospodarstwo />;
}
