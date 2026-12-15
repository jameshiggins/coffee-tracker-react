import { test, expect } from '@playwright/test';
import { installApi } from './support/mockApi.js';

/**
 * The landing map is code-split behind a placeholder so first paint stays
 * fast, but it must load on its own: a visitor who only looks at the page
 * (no click, scroll, key or mouse move) still ends up with a live map.
 */
test('the map loads without any interaction', async ({ page }) => {
  await installApi(page);
  await page.goto('/map');
  // No page.mouse / keyboard / scroll calls anywhere in this test.
  await expect(page.locator('.leaflet-container')).toBeVisible({ timeout: 5000 });
  await expect(page.getByRole('button', { name: /explore canadian coffee roasters/i })).toHaveCount(0);
});
