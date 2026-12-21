import { test, expect } from "@playwright/test";

test('4 addToCartByXpath',async({page}) =>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    //await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    
    await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
    await page.waitForTimeout(3000);
    //await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible() ;

})


