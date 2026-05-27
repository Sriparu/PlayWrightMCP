import { test, expect } from '@playwright/test';

test('Verify Admin Module Access - Saucedemo', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify the page URL contains the inventory path (navigation succeeded)
    await expect(page).toHaveURL(/inventory.html/);

    // Verify the page contains the text "Swag Labs"
    await expect(page.getByText('Swag Labs')).toBeVisible();

    // Click Add to cart for "Sauce Labs Backpack" directly on the inventory page
    await page.locator('#add-to-cart-sauce-labs-backpack').click({ timeout: 15000 });

    // Verify the cart badge shows 1 item
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
