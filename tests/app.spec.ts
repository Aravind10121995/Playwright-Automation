import {test, expect} from '@playwright/test';

test('hello app', async ({page}) => {

    await page.goto('');
})