import { test, expect, type Page } from "@playwright/test";

// Names must be unique per user: add a suffix so tests can run again
async function createTemplate(page: Page, base: string) {
  const name = `${base} ${Date.now().toString(36)}`;
  await page.goto("/templates");
  await page.getByRole("button", { name: "New template" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Template name").fill(name);
  await dialog.getByRole("button", { name: "Create" }).click();
  await expect(page).toHaveURL(/\/templates\/[^/]+\/edit$/);
  await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
  await editorReady(page);
}

// The visual editor loads after the page: wait for its blocks
async function editorReady(page: Page) {
  await expect(page.locator("[data-block-root]").first()).toBeVisible();
}

const blocks = (page: Page) => page.locator("[data-block-root]");
const order = async (page: Page) =>
  (await blocks(page).evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")!.split(" ")[0]))).join(",");

test("create a template, edit it with special characters, preview and save", async ({ page }) => {
  await createTemplate(page, "E2E special characters");
  const before = await blocks(page).count();

  // Add a text block from the sidebar and type text that used to break templates
  await page.getByRole("button", { name: "Text", exact: true }).click();
  await expect(blocks(page)).toHaveCount(before + 1);
  const text = "Hi {first_name}, price < 10 & more";
  await page.getByRole("textbox", { name: "Content" }).fill(text);

  // The preview is compiled on the server and shows the text as typed
  await page.getByRole("tab", { name: "Preview" }).click();
  const preview = page.locator('iframe[title="Email Preview"]');
  await expect(preview).toHaveAttribute("srcdoc", /Hi \{first_name\}, price &lt; 10 &amp; more/);
  await expect(page.getByText("The preview could not be updated")).toHaveCount(0);

  // Saved, and still there after a reload
  await expect(page.getByText("Saved", { exact: true })).toBeVisible({ timeout: 10_000 });
  await page.reload();
  await editorReady(page);
  await page.getByRole("tab", { name: "Plain Text" }).click();
  await expect(page.locator(".cm-content")).toContainText(text, { timeout: 10_000 });
});

test("the visual editor works with the keyboard", async ({ page }) => {
  await createTemplate(page, "E2E keyboard");
  const initial = await order(page);
  const [first, second] = initial.split(",");

  await blocks(page).first().focus();
  await page.keyboard.press("ArrowDown");
  await expect(blocks(page).nth(1)).toBeFocused();

  // Enter selects, Alt+ArrowDown moves the block down
  await page.keyboard.press("Enter");
  await expect(blocks(page).nth(1)).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Alt+ArrowDown");
  expect((await order(page)).split(",")[2]).toBe(second);

  // Delete removes the selected block, undo brings it back
  const count = await blocks(page).count();
  await page.keyboard.press("Delete");
  await expect(blocks(page)).toHaveCount(count - 1);
  await page.keyboard.press("ControlOrMeta+z");
  await expect(blocks(page)).toHaveCount(count);
  expect((await order(page)).split(",")[0]).toBe(first);
});

test("export dialog keeps focus inside and closes with Escape", async ({ page }) => {
  await createTemplate(page, "E2E export");
  const exportButton = page.getByRole("button", { name: "Export" });
  await exportButton.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("tab", { name: "Download" })).toHaveAttribute("aria-selected", "true");
  for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(exportButton).toBeFocused();
});

test("gallery template clones into the editor and previews", async ({ page }) => {
  await page.goto("/gallery/welcome-modern");
  await page.getByRole("button", { name: /Use this template/ }).click();
  await expect(page).toHaveURL(/\/templates\/[^/]+\/edit$/);
  await editorReady(page);
  expect(await blocks(page).count()).toBeGreaterThan(3);
  await page.getByRole("tab", { name: "Preview" }).click();
  await expect(page.locator('iframe[title="Email Preview"]')).toHaveAttribute("srcdoc", /<html/i);
});

test.describe("small screens", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("navigation becomes a menu that closes with Escape", async ({ page }) => {
    await page.goto("/templates");
    const open = page.getByRole("button", { name: "Open menu" });
    await open.click();
    const nav = page.locator("#mobile-nav");
    await expect(nav.getByRole("link", { name: "Templates" })).toHaveAttribute("aria-current", "page");
    await page.keyboard.press("Escape");
    await expect(nav).toBeHidden();
    await expect(open).toBeFocused();
  });
});
