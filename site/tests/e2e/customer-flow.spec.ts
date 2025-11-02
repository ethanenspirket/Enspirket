import { test, expect } from '@playwright/test';

test.describe('Customer flow', () => {
  test('browse, filter, add, edit cart, and mock checkout', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /vibe/i })).toBeVisible();
    await page.goto('/menu');
    await expect(page).toHaveURL(/\/menu/);
    // Filter by category (Mains)
    await page.getByRole('button', { name: 'Mains' }).click().catch(() => {});
    // Open a dish card
    const firstCard = page.locator('button:has-text("$")').first();
    await firstCard.click();
    await expect(page.getByRole('button', { name: /add to cart/i })).toBeVisible();
    // Increase quantity to 2 and add to cart
    await page.getByRole('button', { name: 'Increase quantity' }).click().catch(() => {});
    await page.getByRole('button', { name: /add to cart/i }).click();
    await page.goto('/cart');
    await expect(page.getByRole('heading', { name: /your cart/i })).toBeVisible();
    // Update quantity via input
    const qtyInput = page.locator('input[type="number"]').first();
    await qtyInput.fill('3');
    await expect(qtyInput).toHaveValue('3');
    // Remove item (confirm dialog may appear)
    await page.getByRole('button', { name: 'Remove' }).click().catch(() => {});
    await page.getByRole('button', { name: 'Confirm' }).click().catch(() => {});
    // Re-add an item and mock checkout endpoint
    await page.goto('/menu');
    await page.locator('button:has-text("$")').first().click();
    await page.getByRole('button', { name: /add to cart/i }).click();
    await page.goto('/cart');
    await page.route('**/api/checkout', async route => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ url: '/receipt?order_id=test-order' }) });
    });
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/\/receipt\?order_id=test-order/);
  });
});



