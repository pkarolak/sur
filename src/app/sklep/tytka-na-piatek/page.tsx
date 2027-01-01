import type { Metadata } from "next";
import { TytkaNaPiatek } from "@/ekrany/TytkaNaPiatek";

export const metadata: Metadata = { title: "Tytka na piątek" };

export default function Strona() {
  return <TytkaNaPiatek />;
}
