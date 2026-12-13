import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.amazon.in/');

  await expect(page.getByRole('link', { name: 'Amazon.in' })).toBeVisible()
  await page.getByRole('link', { name: 'Amazon.in' }).click()

  
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('Mobiles')
  await page.getByRole('button', { name: 'Go', exact: true }).click()
  await page.locator('#a-autoid-3').getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Go to Cart' }).click();
  await page.getByRole('button', { name: 'Proceed to Buy Buy Amazon' }).click();
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
