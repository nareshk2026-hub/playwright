import { test, expect} from '@playwright/test';

test('handle frames @smoke', async ({page}) => {

    await page.goto('https://demo.automationtesting.in/Frames.html')

    // const text_box1 = page.locator('//input[@type="text"]').nth(1)

    const frame1 = page.frameLocator('#singleframe').locator('//input[@type="text"]').fill("FRAME LOCATOR")


    
})

