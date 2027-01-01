"use client";

import { useEffect } from "react";
import { pilnujWygladu } from "@/pamiec/wyglad";

export function Motyw() {
  useEffect(() => pilnujWygladu(), []);
  return null;
}
