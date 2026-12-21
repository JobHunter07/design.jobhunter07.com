import { test, expect } from 'playwright/test';

const stories: [string, string][] = [
  ['blog-post-page--full-page-desktop', 'Astro + MDX Blog Stack'],
  ['blog-post-page--full-page-i-pad-1180', 'Was This Worth Your Hunt?'],
  ['blog-post-page--full-page-phone', 'Stop Applying Into The Void'],
  ['blog-post-page--share-open-phone', 'Copy hook + Open LinkedIn'],
  ['blog-post-page--sidebar-categories-story', 'Roadmap'],
  ['blog-post-page--sidebar-supporter-story', 'Fuel The Hunt'],
];
for (const [id, text] of stories) {
  test(`Blog Post Page ${id}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await expect(page.getByText(text).first()).toBeVisible({ timeout: 30000 });
  });
}
