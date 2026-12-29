/** contact.spec - What the contact form says when the spam check stops a message, and without JavaScript */

import { test, expect } from '@playwright/test';

// Why mocked: the real check only runs on Vercel, and these tests must never send an email
const BLOCKED = { status: 403, contentType: 'application/json', body: JSON.stringify({ error: 'Blocked by the spam check' }) };

test.describe('Contact form', () => {
  test('a blocked message tells the sender to email instead, and keeps what they typed', async ({ page }) => {
    // Why: only Vercel serves BotID's script, and the form waits for it before posting
    await page.route('**/a-4-a/c.js*', (route) =>
      route.fulfill({ contentType: 'text/javascript', body: "window.V_C.push({ b: 1, v: '', e: '', d: 0 });" })
    );
    await page.route('**/api/contact/', (route) => route.fulfill(BLOCKED));
    await page.goto('/contact/');
    await page.getByLabel('Name').fill('Test Person');
    await page.getByLabel('Email', { exact: true }).fill('test.person@example.com');
    await page.getByRole('textbox', { name: 'Message' }).fill('I would like to talk about a role.');
    await page.getByRole('button', { name: 'Send message' }).click();

    await expect(page.locator('#contact-form').getByRole('alert')).toContainText('stopped by the spam check');
    await expect(page.locator('#contact-form').getByRole('alert')).toContainText('email me directly');
    await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('I would like to talk about a role.');
  });

  test('a blocked plain form post says the same after the redirect back', async ({ page }) => {
    await page.goto('/contact/?error=blocked#contact-form');
    await expect(page.locator('#contact-form').getByRole('alert')).toContainText('stopped by the spam check');
  });

  test('without JavaScript the form says to email instead', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto('/contact/');
    await expect(page.locator('#contact-form noscript p')).toBeVisible();
    await context.close();
  });
});
