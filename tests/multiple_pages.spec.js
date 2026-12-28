import { test, expect } from '@playwright/test';

// hande multiple pages 




test.describe('window handing', () => {
    /** @type {import('@playwright/test').Page} */
    let mypage;
    /** @type {import('@playwright/test').BrowserContext} */
    let context;

    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();
        mypage = await context.newPage();
    });

    test.afterEach(async () => {
        await context.close();
    });
    test.skip('Multiple Pages Handling', async () => {

        // const page1 = await context.newPage()
        

        // await page1.goto('https://falconcart.in/')

        // let falcon_header = page1.locator("//span[text()='Falcon Cart']")

            // Validate the falcon cart header is visible
        // await expect(falcon_header).toBeVisible()

        await mypage.goto('https://demo.automationtesting.in/Index.html')

        let logo = mypage.locator("[id='logo']")

        // Validate the logo is visible
        await expect(logo).toBeVisible()

        await mypage.waitForTimeout(5000)
        // await page2.waitForTimeout(5000)

        await mypage.close()
        // await page2.close()


    })

    test('multiple tabs handling', async () => {


        // const page = await context.newPage()

        await mypage.goto('https://demo.automationtesting.in/Windows.html')

        

        let click_button = mypage.locator("//a[@href='http://www.selenium.dev']/button")

        const promise_page = context.waitForEvent('page');
        await click_button.click();
        const new_page = await promise_page;

        await new_page.waitForLoadState("domcontentloaded")
        await expect(new_page).toHaveURL('https://www.selenium.dev/')

        await new_page.waitForTimeout(5000)

        await new_page.close()


    })

})