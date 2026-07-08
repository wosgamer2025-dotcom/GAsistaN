import { test, expect } from "@playwright/test";

test("onboarding flow", async ({ page }) => {
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  
  await page.goto("http://localhost:3000");
  await expect(page.getByRole('heading', { name: 'G Asistan' })).toBeVisible({ timeout: 15000 });

  await page.click("text=Uygulamaya Git");
  
  // Give it some time and take a screenshot to see what's on screen
  await page.waitForTimeout(5000);
  await page.screenshot({ path: 'onboarding-welcome.png' });
  
  // Use a more generic locator
  const heading = page.locator('h1');
  await expect(heading).toContainText("G Asistan", { timeout: 15000 });
});

