import type { Metadata } from "next";
import { dane } from "@/dane";
import { Roslina } from "@/ekrany/Roslina";

interface Parametry {
  params: Promise<{ roslina: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => dane.pobierzRosliny().map((w) => ({ roslina: w.id }));

export async function generateMetadata({ params }: Parametry): Promise<Metadata> {
  return { title: dane.pobierzRosline((await params).roslina)?.roslina.nazwa };
}

export default async function Strona({ params }: Parametry) {
  return <Roslina id={(await params).roslina} />;
}
