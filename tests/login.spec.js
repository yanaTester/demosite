// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('successful authorization', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/login');
  await loginPage.login('myUsername', 'dscYjrA!57zDcD@');
  await expect(page).toHaveURL('/profile');
  await expect(page.getByText('myUsername', { exact: true })).toBeVisible();
});

test('unsuccessful authorization', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/login');
  await loginPage.login('myUsername', 'wrongPassword');
  await expect(page).not.toHaveURL('/profile');
  await expect(page.getByText('Invalid username or password!', { exact: true })).toBeVisible();
});