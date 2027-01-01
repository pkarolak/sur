import type { DataIso } from "./typy";

/**
 * Dzień, który strona uznaje za „dziś”. Ustala go next.config.ts w chwili budowania.
 * Zmienna DZIEN_POKAZU pozwala zbudować stronę na inny dzień, np. testowy 2027-01-04.
 */
export const DZIEN_POKAZU: DataIso = process.env.NEXT_PUBLIC_DZIEN_POKAZU ?? "2027-01-05";
