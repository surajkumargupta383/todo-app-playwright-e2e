import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  const input = page.getByTestId('text-input');
  await  input.fill('buy groceries');
  await  input.press('Enter');
  await input.fill('Milk');
  await input.press('Enter');
  await input.fill('Go for Walk');
  await input.press('Enter');
  await input.fill('pay rent');
  await input.press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'buy groceries' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'Go for Walk' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByText('pay rent')).toBeVisible();
  await expect(page.getByTestId('todo-list')).toContainText('pay rent');
  await expect(page.getByTestId('todo-list')).toContainText('Milk');
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'All' }).click();
});