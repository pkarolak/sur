import type { Metadata } from "next";
import { dane } from "@/dane";
import { Produkt } from "@/ekrany/Produkt";

interface Parametry {
  params: Promise<{ produkt: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => dane.pobierzProdukty().map((w) => ({ produkt: w.id }));

export async function generateMetadata({ params }: Parametry): Promise<Metadata> {
  return { title: dane.pobierzProdukt((await params).produkt)?.nazwa };
}

export default async function Strona({ params }: Parametry) {
  return <Produkt id={(await params).produkt} />;
}
