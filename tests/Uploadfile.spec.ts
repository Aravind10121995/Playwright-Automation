import {test, expect} from '@playwright/test';

test ('upload file',async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload')
})