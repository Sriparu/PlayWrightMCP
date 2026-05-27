import { test, expect } from '@playwright/test';

test('Publix: search Organic Milk and add Organic Valley Grassmilk Whole to cart (ZIP 33559, guest)', async ({ page }) => {
  await page.goto('https://www.publix.com/');

  // Dismiss common popups (cookie banners, consent dialogs)
  const popupSelectors = [
    'button:has-text("Accept")',
    'button:has-text("Accept All")',
    'button:has-text("Close")',
    'button[aria-label="Close"]'
  ];
  for (const sel of popupSelectors) {
    try { await page.locator(sel).click({ timeout: 2000 }); } catch (e) { /* ignore */ }
  }

  // Try to set store by ZIP (33559) if a store selector is present
  try {
    const storeBtn = page.locator('text=Change Store, text=Select Store, button:has-text("Find a Store")', { hasText: 'Find' });
    if (await storeBtn.count() > 0) {
      await storeBtn.first().click();
    }
  } catch (e) { /* ignore if not present */ }

  // Attempt to fill ZIP in any common store-search input
  const zipInputs = ['input[name="zip"]', 'input[name="postalCode"]', 'input[placeholder*="ZIP"]', 'input[type="search"]'];
  for (const z of zipInputs) {
    try {
      const el = page.locator(z);
      if (await el.count() > 0) {
        await el.first().fill('33559');
        await el.first().press('Enter');
        break;
      }
    } catch (e) { /* ignore */ }
  }

  // Find search box and search for Organic Milk
  const searchSelectors = ['input[type="search"]', 'input[aria-label*="search"]', 'input[placeholder*="Search"]', 'input[id*="search"]'];
  let searched = false;
  for (const s of searchSelectors) {
    try {
      const el = page.locator(s);
      if (await el.count() > 0) {
        await el.first().fill('Organic Milk');
        await el.first().press('Enter');
        searched = true;
        break;
      }
    } catch (e) { /* ignore */ }
  }
  if (!searched) {
    // fallback: try search via URL
    await page.goto('https://www.publix.com/search?searchtext=Organic%20Milk');
  }

  // Wait for results to load
  await page.waitForLoadState('networkidle');

  // Try to find the specific product in search results
  const product = page.getByText('Organic Valley Grassmilk Whole', { exact: false });
  await expect(product).toBeVisible({ timeout: 15000 });
  await product.first().click();

  // On product page, click Add to Cart
  try {
    const addBtn = page.getByRole('button', { name: /Add to Cart/i });
    await addBtn.click({ timeout: 10000 });
  } catch (e) {
    // fallback: click a button whose text includes Add
    await page.locator('button:has-text("Add")').first().click({ timeout: 10000 });
  }

  // Verify cart or confirmation appears
  const confirmation = page.locator('text=Added to Cart, text=View Cart, .cart-count, .mini-cart');
  await expect(confirmation.first()).toBeVisible({ timeout: 10000 });
});
