import { test, expect } from "@playwright/test";

test.describe("Spanish browser", () => {
  test.use({ locale: "es-ES" });

  test("follows the browser language", async ({ page }) => {
    await page.goto("/templates");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
    const nav = page.getByRole("navigation", { name: "Principal" }).first();
    await expect(nav.getByRole("link", { name: "Plantillas" })).toHaveAttribute("aria-current", "page");
  });

  test("the choice in settings wins over the browser", async ({ page, context }) => {
    await page.goto("/settings");
    await page.getByRole("group", { name: "Idioma" }).getByRole("button", { name: "English" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("navigation", { name: "Main" }).first().getByRole("link", { name: "Templates" })).toBeVisible();

    // Back to Spanish so other tests start from the browser language
    await page.getByRole("group", { name: "Language" }).getByRole("button", { name: "Español" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await context.clearCookies({ name: "mc-locale" });
  });
});

test("the public footer can switch the language", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-US", storageState: { cookies: [], origins: [] } });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("contentinfo").getByRole("button", { name: "Español" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeAttached();
  await context.close();
});
