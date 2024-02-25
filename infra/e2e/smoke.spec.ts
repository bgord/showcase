import { test, expect } from "@playwright/test";

const admin = { username: "admin@example.com", password: "secret" };

test("Login logout flow", async ({ page }) => {
  await page.goto("/login");

  // Login
  await expect(page.getByRole("heading", { name: "SHOWCASE" })).toBeVisible();
  await page.getByLabel("Admin username").fill(admin.username);
  await page.getByLabel("Admin password").fill(admin.password);
  await page.getByRole("button", { name: "Login" }).click();

  // Look around
  await expect(page.getByText("admin")).toBeVisible();

  // Logout
  await page.getByRole("link", { name: "Logout" }).click();

  // Look around again
  await expect(page.getByRole("heading", { name: "SHOWCASE" })).toBeVisible();
});
