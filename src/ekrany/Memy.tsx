import { dane } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { GaleriaMemow } from "@/komponenty/GaleriaMemow";

export const Memy = () => (
  <Ekran tytul="Memy dnia" wstecz="/">
    <GaleriaMemow memy={dane.pobierzMemy()} siatka />
  </Ekran>
);
