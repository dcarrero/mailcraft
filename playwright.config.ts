import { defineConfig, devices } from "@playwright/test";

// End-to-end tests against the production build and a real PostgreSQL.
// Needs DATABASE_URL (a disposable database: the tests create data in it)
// and `npm run build` first. See CONTRIBUTING.md.

const PORT = 3100;
export const BASE_URL = `http://localhost:${PORT}`;
export const AUTH_SECRET = process.env.E2E_AUTH_SECRET ?? "e2e-only-secret-0123456789abcdef0123456789";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL: BASE_URL,
    storageState: "e2e/.auth/user.json",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
  webServer: {
    command: "sh e2e/serve.sh",
    url: `${BASE_URL}/robots.txt`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      PORT: String(PORT),
      HOSTNAME: "127.0.0.1",
      DATABASE_URL: process.env.DATABASE_URL ?? "",
      AUTH_SECRET,
      AUTH_URL: BASE_URL,
      AUTH_TRUST_HOST: "true",
    },
  },
});
