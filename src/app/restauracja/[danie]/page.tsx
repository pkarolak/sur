import type { Metadata } from "next";
import { dane } from "@/dane";
import { Danie } from "@/ekrany/Danie";

interface Parametry {
  params: Promise<{ danie: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => dane.pobierzDania().map((w) => ({ danie: w.id }));

export async function generateMetadata({ params }: Parametry): Promise<Metadata> {
  return { title: dane.pobierzDanie((await params).danie)?.danie.nazwa };
}

export default async function Strona({ params }: Parametry) {
  return <Danie id={(await params).danie} />;
}
