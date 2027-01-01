import type { Metadata } from "next";
import { dane } from "@/dane";
import { Przepis } from "@/ekrany/Przepis";

interface Parametry {
  params: Promise<{ przepis: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => dane.pobierzPrzepisy().map((w) => ({ przepis: w.id }));

export async function generateMetadata({ params }: Parametry): Promise<Metadata> {
  return { title: dane.pobierzPrzepis((await params).przepis)?.tytul };
}

export default async function Strona({ params }: Parametry) {
  return <Przepis id={(await params).przepis} />;
}
