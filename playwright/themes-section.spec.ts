import { test, expect } from 'playwright/test';

// Themes section (plans#11): presets, 3-step maker, token controls,
// per-section previews, token export. Canvas-only iframe URLs.

test.describe('Themes section', () => {
  // Storybook dev compiles stories on first hit; allow for cold start.
  test.setTimeout(120_000);
  test('preset gallery applies Dark and previews update', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-presets--gallery');
    await expect(page.getByLabel('Preset theme')).toBeVisible({ timeout: 60_000 });
    await page.getByLabel('Preset theme').selectOption('dark');
    const preview = page.locator('[data-jh-preview="Dark"]');
    await expect(preview).toBeVisible();
    await expect(preview.getByText('One Card. One Role. 48 Hours.')).toBeVisible();
  });

  test('christmas preset opt-in: gift story, snow motif, not gallery default (themes#7)', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-presets--give-the-gift-of-hunting');
    await expect(page.getByLabel('Preset theme')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByLabel('Preset theme')).toHaveValue('give-the-gift-of-hunting');
    await expect(page.getByText(/keep seekers free forever/i).first()).toBeVisible();
    await expect(page.locator('[data-jh-motif="snow"]')).toBeVisible();
    await expect(page.locator('[data-jh-preview="Give the Gift of Hunting"]')).toBeVisible();
    await page.goto('/iframe.html?id=themes-presets--gallery');
    await expect(page.getByLabel('Preset theme')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByLabel('Preset theme')).not.toHaveValue('give-the-gift-of-hunting');
  });

  test('theme maker walks 3 steps and saves a readable theme', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-theme-maker--wizard');
    await expect(page.getByText('Step 1 of 3 — Base Colors')).toBeVisible({ timeout: 60_000 });
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Step 2 of 3 — Accents, Radius, Density, Font')).toBeVisible();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Step 3 of 3 — Name & Save')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Save Theme' })).toBeEnabled();
    await page.getByRole('button', { name: 'Save Theme' }).click();
    await expect(page.getByText(/now applies on every site/)).toBeVisible();
  });

  test('token controls story renders previews and export', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-token-controls--playground');
    await expect(page.getByText('Theme Playground — Every Token Is A Control')).toBeVisible();
    await expect(page.locator('[data-jh-export="css"]')).toContainText('--jh-canvas');
    await expect(page.locator('[data-jh-export="json"]')).toContainText('"sage"');
  });

  test('section previews show every preset', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-section-previews--every-preset');
    for (const name of ['Balanced Stone', 'Sage Trailhead', 'Slate Dispatch', 'Give the Gift of Hunting', 'Dark']) {
      await expect(page.locator(`[data-jh-preview="${name}"]`)).toBeVisible();
    }
  });

  test('no Clarity or GA4 in Storybook themes stories', async ({ page }) => {
    await page.goto('/iframe.html?id=themes-presets--gallery');
    const html = await page.content();
    expect(html).not.toContain('clarity.ms');
    expect(html).not.toContain('googletagmanager');
  });
});
