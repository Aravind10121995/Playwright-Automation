import {test , expect} from '@playwright/test'

test('5 handle drop down', async ({page}) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    //await page.waitForTimeout(3000);
    await page.locator('#login-button').click();

    await page.locator("//select[@aria-label='Sort products']").
    selectOption({label:'Price (high to low)'});
    await page.waitForTimeout(3000);

    await expect(page.locator('.product_sort_container')).toHaveValue('hilo');


})