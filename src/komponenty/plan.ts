import type { CSSProperties } from "react";

/** Miejsce w głębi sceny: dodatni plan zostaje w tyle przy przewijaniu, ujemny idzie przodem. Ruch jest w `glebia.css`. */
export const naPlanie = (plan?: string) => (plan ? { "data-plan": "", style: { "--plan": plan } as CSSProperties } : {});
