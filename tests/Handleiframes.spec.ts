import {test, expect} from '@playwright/test';

test('6 Handleiframes',async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/iframe");

    const editor = page.frameLocator('#mce_0_ifr').locator('body');

    await editor.click();

    await page.waitForTimeout(3000);

    await editor.fill('Playwright Automation Testing');

    await expect(editor).toHaveText('Playwright Automation Testing')

})