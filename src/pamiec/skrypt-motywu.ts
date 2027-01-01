import { TLO_EKRANU } from "@/style/tlo-ekranu";

export const KLUCZ_WYGLADU = "poludnie.wyglad.v1";
export const CIEMNY_SYSTEM = "(prefers-color-scheme: dark)";

/** Wykonuje się w nagłówku strony, przed pierwszym rysowaniem, więc nie miga zły motyw. */
export const SKRYPT_MOTYWU = `(function(){var w=null;try{w=localStorage.getItem(${JSON.stringify(KLUCZ_WYGLADU)})}catch(e){}
var c=w==="ciemny"||(w!=="jasny"&&matchMedia(${JSON.stringify(CIEMNY_SYSTEM)}).matches)?"ciemny":"jasny";
document.documentElement.dataset.motyw=c;
var m=document.createElement("meta");m.name="theme-color";m.content=${JSON.stringify(TLO_EKRANU)}[c];document.head.appendChild(m)})()`;
