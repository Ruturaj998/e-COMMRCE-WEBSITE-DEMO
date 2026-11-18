import { test, expect } from "@playwright/test";
test.describe("database-backed admin", () => {
  test.skip(!process.env.E2E_ADMIN_EMAIL || !process.env.E2E_ADMIN_PASSWORD, "Requires seeded test database credentials");
  test("admin can sign in, view products and sign out", async ({ page }) => { await page.goto("/login"); await page.getByLabel("Email").fill(process.env.E2E_ADMIN_EMAIL!); await page.getByLabel("Password").fill(process.env.E2E_ADMIN_PASSWORD!); await page.getByRole("button", { name: "Sign in" }).click(); await page.goto("/admin/products"); await expect(page.getByRole("heading", { name: "Products" })).toBeVisible(); await page.getByRole("button", { name: "Sign out" }).click(); await expect(page).toHaveURL("/"); });
});
