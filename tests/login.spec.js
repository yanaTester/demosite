// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('successful authorization', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.login(process.env.USER_NAME, process.env.USER_PASSWORD);
  await expect(page).toHaveURL('/profile');
  await expect(page.getByText('myUsername', { exact: true })).toBeVisible();
});

test('unsuccessful authorization', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.login(process.env.USER_NAME, 'wrongPassword');
  await expect(page).not.toHaveURL('/profile');
  await expect(page.getByText('Invalid username or password!', { exact: true })).toBeVisible();
});