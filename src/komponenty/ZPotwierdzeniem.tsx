"use client";

import { CheckCircleIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { t } from "@/typografia";
import p from "./Przycisk.module.css";
import s from "./ZPotwierdzeniem.module.css";

/** Przycisk zmienia się w potwierdzenie na tym samym ekranie. Nic nie jest zapisywane ani wysyłane. */
export function ZPotwierdzeniem({ przycisk, tytul, children }: { przycisk: string; tytul: string; children: ReactNode }) {
  const [potwierdzone, setPotwierdzone] = useState(false);
  const potwierdzenie = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!potwierdzone) return;
    potwierdzenie.current?.focus({ preventScroll: true });
    potwierdzenie.current?.scrollIntoView({ block: "nearest" });
  }, [potwierdzone]);

  return (
    <div className={s.dzialanie}>
      {potwierdzone ? (
        <div ref={potwierdzenie} tabIndex={-1} role="status" className={s.potwierdzenie}>
          <CheckCircleIcon size={28} weight="fill" aria-hidden="true" />
          <div>
            <p className={s.tytul}>{t(tytul)}</p>
            {children}
          </div>
        </div>
      ) : (
        <button type="button" className={p.glowny} onClick={() => setPotwierdzone(true)}>{przycisk}</button>
      )}
    </div>
  );
}
