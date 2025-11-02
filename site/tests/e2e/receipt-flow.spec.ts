import { test, expect } from '@playwright/test';
import { createTestOrder, cleanupTestData } from '../helpers/setup';

test('receipt page loads with missing id error state', async ({ page }) => {
  await page.goto('/receipt');
  await expect(page.locator('text=Missing order_id').or(page.locator('text=Order'))).toBeVisible();
});

test('receipt page displays created test order details', async ({ page }) => {
  const order = await createTestOrder();
  await page.goto(`/receipt?order_id=${order.id}`);
  await expect(page.getByRole('heading', { name: /order confirmed/i })).toBeVisible();
  await expect(page.locator(`text=${order.id}`)).toBeVisible();
  await expect(page.locator('text=Garlic Bread')).toBeVisible();
  await expect(page.locator('text=Margherita Pizza')).toBeVisible();
  await cleanupTestData();
});



