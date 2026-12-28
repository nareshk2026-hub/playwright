import { test, expect} from '@playwright/test';


test('sliding operation', async ({page}) => {


    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const title = page.locator('//h2[text()="Slider"]')

    await title.scrollIntoViewIfNeeded()

    const handle = page.locator('#slider-range .ui-slider-handle').first()
    const bounds = await handle.boundingBox()

    if (!bounds) {
        throw new Error('Could not determine the slider handle bounds')
    }

    const handleCenterX = bounds.x + bounds.width / 2
    const handleCenterY = bounds.y + bounds.height / 2

    await page.mouse.move(handleCenterX, handleCenterY)
    await page.mouse.down()
    await page.mouse.move(handleCenterX + 50, handleCenterY)
    await page.mouse.up()

    


})

test('sliding ', async ({page}) => {


    await page.goto('https://vinothqaacademy.com/mouse-event/')

    const title = page.locator('//h2[text()="Slider"]')

    const status_value = page.locator('#sliderStatus')

    await title.scrollIntoViewIfNeeded()

    const slider = page.locator('#handle_max')

    const bounding = await slider.boundingBox()

    console.log(bounding)

    if (!bounding) {
        throw new Error('Could not determine the slider handle bounds')
    }

    const value = await status_value.textContent()

    console.log(value)

    const handleCenterX = bounding.x + bounding.width / 2
    const handleCenterY = bounding.y + bounding.height / 2

    await page.mouse.move(handleCenterX, handleCenterY)

    await page.mouse.down()

    await page.mouse.move(handleCenterX + 50, handleCenterY)

    await page.mouse.up()

    // await slider.dragTo(slider, { targetPosition: { x: 324 + 50, y: 472 + 10} })

    const after_slide_value = await status_value.textContent()
    

    await expect(after_slide_value).not.toEqual(value)


})