import type { NextConfig } from "next";

/** Do 4 stycznia 2027 piekarnia jest naprawdę zamknięta, więc pokaz nie zaczyna się wcześniej. */
const NAJWCZESNIEJ = "2027-01-05";

function dzienPokazu(): string {
  if (process.env.DZIEN_POKAZU) return process.env.DZIEN_POKAZU;
  const dzis = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(new Date());
  return dzis > NAJWCZESNIEJ ? dzis : NAJWCZESNIEJ;
}

const nextConfig: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_DZIEN_POKAZU: dzienPokazu() },
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
};

export default nextConfig;
