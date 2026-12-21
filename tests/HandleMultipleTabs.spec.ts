import {test, expect} from '@playwright/test';

test ('Handle Multiple tabs', async ({page}) => {
    page.goto('https://the-internet.herokuapp.com/windows');

    await page.waitForTimeout(3000);

    await Promise.all ([page.waitForEvent('popup'),
    
      page.getByRole('link', { name: 'Click Here' }).click()]);

    await page.waitForTimeout(3000);

    await expect(page.getByRole('heading', { name: 'New Window' })).toBeVisible();
await page.waitForTimeout(3000);
})