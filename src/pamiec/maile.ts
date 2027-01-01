import { DOMYSLNY_TRYB_MAILI, type TrybMaili } from "@/dane";
import { utworzWybor } from "./wybor";

/** Dotyczy dań, przy których gość sam niczego nie zmienił. */
export const maile = utworzWybor<TrybMaili>("poludnie.maile.v1", ["codziennie", "gdy-wraca"]);

export const useTrybMaili = (): TrybMaili => maile.useWybor() ?? DOMYSLNY_TRYB_MAILI;
