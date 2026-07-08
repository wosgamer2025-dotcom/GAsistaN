import { test, expect } from "@playwright/test";

test("task management", async ({ page }) => {
  // Bypassing onboarding via script
  await page.goto("http://localhost:3000");
  await page.evaluate(() => {
    localStorage.setItem('onboardingCompleted', 'true');
    // idb-keyval uses IndexedDB, setting it via script is better
  });
  
  // Since we can't easily set IndexedDB from here without a library, 
  // let's just do the onboarding steps but with better locators.
  
  await page.goto("http://localhost:3000/onboarding/welcome");
  await page.getByRole('button', { name: /Sizi Tanıyalım/i }).click();
  
  await page.waitForURL(/.*name/);
  await page.getByPlaceholder('İsminiz...').fill("Test User");
  await page.getByRole('button', { name: /Devam Et/i }).click();
  
  await page.waitForURL(/.*personalize/);
  await page.getByRole('button', { name: /Harika, Devam Et/i }).click();
  
  await page.waitForURL(/.*notifications/);
  await page.getByRole('button', { name: /Şimdilik Atla/i }).click();
  
  await page.waitForURL(/.*reminders/);
  await page.getByRole('button', { name: /Devam Et/i }).click();
  
  await page.waitForURL(/.*silent-hours/);
  await page.getByRole('button', { name: /Devam Et/i }).click();
  
  await page.waitForURL(/.*work-hours/);
  await page.getByRole('button', { name: /Devam Et/i }).click();
  
  await page.waitForURL(/.*calendar/);
  await page.getByRole('button', { name: /Son Adım/i }).click();
  
  await page.waitForURL(/.*tips/);
  await page.getByRole('button', { name: /Uygulamayı Başlat/i }).click();

  await page.waitForURL(/.*panel/, { timeout: 15000 });
  
  // Task Creation
  await page.getByRole('button', { name: /Yeni Görev/i }).first().click();
  await page.waitForURL(/.*tasks\/new/);
  
  await page.getByLabel('Görev Başlığı').fill("Playwright Görevi");
  await page.getByRole('button', { name: 'Görevi Kaydet' }).click();

  await page.waitForURL(/.*tasks/);
  await expect(page.getByText("Playwright Görevi")).toBeVisible();

  // Search
  await page.goto("http://localhost:3000/search");
  await page.getByPlaceholder("Aramaya başlayın...").fill("Playwright");
  await expect(page.getByText("Playwright Görevi")).toBeVisible({ timeout: 10000 });
});

