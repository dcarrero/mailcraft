import { test, expect } from "@playwright/test";

// Pages anyone can see, without signing in
test.use({ storageState: { cookies: [], origins: [] } });

test("landing page: skip link first, links to the gallery", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/MailCraft/);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.getByRole("link", { name: "Browse templates" }).click();
  await expect(page).toHaveURL(/\/gallery/);
});

test("gallery: search filters the templates", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByRole("heading", { name: "Template Gallery" })).toBeVisible();
  const search = page.getByRole("searchbox", { name: "Search templates" });
  await search.fill("receipt");
  await search.press("Enter");
  await expect(page).toHaveURL(/q=receipt/);
  await expect(page.getByRole("heading", { name: /Receipt/ }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Weekly Digest" })).toHaveCount(0);
});

test("private pages send visitors to sign in", async ({ page }) => {
  await page.goto("/templates");
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByLabel("Email address")).toBeVisible();
});
