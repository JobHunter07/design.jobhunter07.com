import { test, expect } from 'playwright/test';

// MCP section (Refs #16): Home explainer, My Keys, Create Key wizard
// (Name -> Scopes -> Copy Once), Connect Your Agent, 29-tool directory,
// Guides, Activity Log + Revoke All, Dark + Phone. Canvas-only iframe URLs.
// Mock data is labelled; no real key ever appears.

test.describe('MCP section', () => {
  // Storybook dev compiles stories on first hit; allow for cold start.
  test.setTimeout(120_000);

  test('home explains MCP with lockup, mock label and 29 tools', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-home--balanced-stone');
    await expect(page.getByText('MCP.JOBHUNTER07.COM')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByRole('heading', { name: 'Agentic Job Hunting To The Fullest' })).toBeVisible();
    await expect(page.getByText('Mock data — design preview')).toBeVisible();
    await expect(page.getByText('29 Tools')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create A Key' })).toBeVisible();
  });

  test('my keys lists mock keys and revoke works', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-my-keys--balanced-stone');
    await expect(page.getByText('Claude On My Laptop')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText('jh07_MOCK_••••4f2a')).toBeVisible();
    await page.getByRole('button', { name: 'Revoke Claude On My Laptop' }).click();
    await expect(page.getByText(/revoked\. That agent can no longer/)).toBeVisible();
  });

  test('create key wizard walks Name, Scopes, Copy Once', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-create-key-wizard--name-your-key');
    await expect(page.getByText('Step 1 of 3 — Name Your Key')).toBeVisible({ timeout: 60_000 });
    await page.getByLabel('Key name').fill('My Test Agent');
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Step 2 of 3 — Choose Scopes')).toBeVisible();
    await page.getByRole('button', { name: 'Create Key' }).click();
    await expect(page.getByText('Step 3 of 3 — Copy It Once')).toBeVisible();
    await expect(page.getByText(/jh07_MOCK_/)).toBeVisible();
    await expect(page.getByText('Mock key — not a real key')).toBeVisible();
  });

  test('connect your agent switches Claude, ChatGPT, Gemini, Other', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-connect-your-agent--claude');
    await expect(page.getByText('Connect Claude')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText('https://mcp.jobhunter07.com/mcp').first()).toBeVisible();
    await page.getByRole('tab', { name: 'ChatGPT' }).click();
    await expect(page.getByText('Connect ChatGPT')).toBeVisible();
    await page.getByRole('tab', { name: 'Gemini' }).click();
    await expect(page.getByText('Connect Gemini')).toBeVisible();
    await page.getByRole('tab', { name: 'Other' }).click();
    await expect(page.getByText('Connect Any MCP Agent')).toBeVisible();
  });

  test('tool directory shows all 29 tools grouped and searchable', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-tool-directory--balanced-stone');
    await expect(page.getByText('Profile, Range & Imports')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText('Themes & Settings')).toBeVisible();
    await expect(page.getByText('Support', { exact: true })).toBeVisible();
    await expect(page.locator('[data-mcp-tool]')).toHaveCount(29);
    await page.getByLabel('Search tools').fill('theme');
    await expect(page.locator('[data-mcp-tool="apply_theme"]')).toBeVisible();
    await expect(page.locator('[data-mcp-tool="get_range"]')).toHaveCount(0);
  });

  test('guides cards render', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-guides--balanced-stone');
    await expect(page.getByText('Connect Claude In 2 Minutes')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText('Safety, Scopes & Revoking')).toBeVisible();
  });

  test('activity log revoke-all asks first, then revokes', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-activity-log--balanced-stone');
    await expect(page.getByText('get_work_profile')).toBeVisible({ timeout: 60_000 });
    await page.getByRole('button', { name: 'Revoke All Keys' }).click();
    await expect(page.getByText('Revoke every key?')).toBeVisible();
    await page.getByRole('button', { name: 'Yes, Revoke All' }).click();
    await expect(page.getByText(/All keys revoked/)).toBeVisible();
  });

  test('dark and phone variants render', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-home--dark');
    await expect(page.getByRole('heading', { name: 'Agentic Job Hunting To The Fullest' })).toBeVisible({ timeout: 60_000 });
    await page.goto('/iframe.html?id=mcp-phone--phone-home');
    await expect(page.getByText('MCP.JOBHUNTER07.COM')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Keys' })).toBeVisible();
  });

  test('no Clarity or GA4 in Storybook MCP stories', async ({ page }) => {
    await page.goto('/iframe.html?id=mcp-home--balanced-stone');
    const html = await page.content();
    expect(html).not.toContain('clarity.ms');
    expect(html).not.toContain('googletagmanager');
  });
});
