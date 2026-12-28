import { test, expect} from '@playwright/test';



test('access data from web tables', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const table_Data = page.locator('table[name="BookTable"] tbody tr')

    const title = page.locator('//h2[text()="Static Web Table"]')

    await title.scrollIntoViewIfNeeded()

    await expect(title).toBeVisible()

     const count  = await table_Data.count()

    console.log('The row count is', count)

    const reading_Data = await table_Data.allTextContents()

    const table_value = await table_Data.nth(3).locator('td').nth(1).textContent()

    // console.log(table_value)

    // table_Data.filter({ hasText: 'Learn Selenium' }).locator('td').nth(1).click()

   


 
})
