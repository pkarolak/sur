import type { Metadata } from "next";
import { dane, dzienMiesiac } from "@/dane";
import { Wieczor } from "@/ekrany/Wieczor";

interface Parametry {
  params: Promise<{ data: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => dane.pobierzWieczory().map(({ data }) => ({ data }));

export async function generateMetadata({ params }: Parametry): Promise<Metadata> {
  return { title: `Milonga ${dzienMiesiac((await params).data)}` };
}

export default async function Strona({ params }: Parametry) {
  return <Wieczor wieczor={dane.pobierzWieczor((await params).data)!} />;
}
