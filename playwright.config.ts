import { defineConfig, devices } from "@playwright/test";

/** Testy chodzą po zbudowanej stronie, więc najpierw `npm run build`. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4173", channel: "chrome", locale: "pl-PL" },
  projects: [
    { name: "telefon", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: "komputer", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1280, height: 860 } } },
    // Wymaga `npx playwright install webkit`, dlatego włącza się osobno: `npm run e2e:safari`.
    ...(process.env.SAFARI
      ? [{ name: "safari", use: { browserName: "webkit" as const, channel: undefined, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } }]
      : []),
  ],
  webServer: { command: "npm start", url: "http://127.0.0.1:4173/restauracja", reuseExistingServer: true },
});
