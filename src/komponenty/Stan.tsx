import type { ReactNode } from "react";
import s from "./Stan.module.css";

/** Stan zapisany słowem. Pełna kropka znaczy, że coś jest, a pusta, że tego brak. */
export const Stan = ({ jest, children }: { jest: boolean; children: ReactNode }) => (
  <span className={`${s.stan} ${jest ? s.jest : s.brak}`}>{children}</span>
);
