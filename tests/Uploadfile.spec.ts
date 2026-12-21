import {test, expect} from '@playwright/test';

test ('upload file',async ({page}) => {
    page.goto('https://the-internet.herokuapp.com/upload')
})