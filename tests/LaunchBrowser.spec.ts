import {test, expect} from '@playwright/test';



    test ( '2 launch browser and navigate', async ({page}) =>{
        await page.goto('https://www.saucedemo.com/');
        await page.waitForTimeout(4000);
        await expect (page).toHaveTitle('Swag Labs');

       //await expect(page.locator("//input[@id='login-button']")).toBeVisible();

         await   expect(page.locator('#login-button')).toBeVisible();
    
    })