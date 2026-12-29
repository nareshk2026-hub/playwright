import { test, expect} from '@playwright/test';

test('drag and drop @regression', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const title = page.locator('//h2[text()="Drag and Drop"]')
    await title.scrollIntoViewIfNeeded()

    const drag_object = page.locator('#draggable')
    const drop_object = page.locator('#droppable')

    // await drag_object.dragTo(drop_object)


    //using mouse events

    const bounds = await drag_object.boundingBox();
    console.log(bounds)
    const drop_bounds = await drop_object.boundingBox();
    console.log(drop_bounds)
    await page.mouse.move(837, 416)
    await page.mouse.down()
    await page.mouse.move(847,552)
    await page.mouse.up()

})

test('drag and drop @sanity', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const title = page.locator('//h2[text()="Drag and Drop"]')
    await title.scrollIntoViewIfNeeded()

    const drag_object = page.locator('#draggable')
    const drop_object = page.locator('#droppable')

    // await drag_object.dragTo(drop_object)


    //using mouse events

    const bounds = await drag_object.boundingBox();
    console.log(bounds)
    const drop_bounds = await drop_object.boundingBox();
    console.log(drop_bounds)
    await page.mouse.move(837, 416)
    await page.mouse.down()
    await page.mouse.move(847,552)
    await page.mouse.up()

})