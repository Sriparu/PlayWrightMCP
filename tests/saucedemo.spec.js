import { test, expect } from '@playwright/test';

test('SauceDemo login shows Swag Labs', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Verify the page URL contains the inventory path (checks navigation)
  await expect(page).toHaveURL(/inventory.html/);

  // Verify the page contains the text "Swag Labs"
  await expect(page.getByText('Swag Labs')).toBeVisible();
});
