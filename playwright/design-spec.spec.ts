import { test, expect } from 'playwright/test';

// Six-systems design spec (design#22): Brian-approved defaults +
// header/logo standard render in Foundations from scale.ts tokens.
test.describe('Design specification foundations', () => {
  test.setTimeout(120_000);

  test('approved defaults and header standard are visible', async ({ page }) => {
    await page.goto('/iframe.html?id=foundations-design-specification--design-specification-docs');
    await expect(page.getByRole('heading', { name: 'Design Specification' })).toBeVisible({ timeout: 60_000 });
    await expect(page.getByRole('heading', { name: /Approved Defaults/ })).toBeVisible();
    await expect(page.getByText(/button radius 12px/)).toBeVisible();
    await expect(page.getByText(/card radius 16px/)).toBeVisible();
    await expect(page.getByText(/mono kickers out/)).toBeVisible();
    await expect(page.getByText(/Themes H1 is Title Case/)).toBeVisible();
    await expect(page.getByText(/Material Symbols Rounded/)).toBeVisible();
    await expect(page.getByRole('heading', { name: /Header And Logo Standard/ })).toBeVisible();
    await expect(page.locator('[data-jh-header-standard="true"]')).toBeVisible();
    await expect(page.getByText(/48px targets/).first()).toBeVisible();
  });
});
