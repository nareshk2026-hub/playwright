import { test, expect} from '@playwright/test';


test('mouse hover @smoke', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html') 
    
    const hover_button = page.locator('div[class="dropdown"]')

    await hover_button.scrollIntoViewIfNeeded()

    await hover_button.hover()

    const hover_content = page.locator('div[class="dropdown-content"] a')

    await expect(hover_content).toHaveCount(2)

})