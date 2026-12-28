import {test, expect} from '@playwright/test';

test('Home Page Validation', async ({page}) => {

    // Navigate to the home page
    
    await page.goto("https://falconcart.in/")

    // let login_button = page.locator("//span[text()='Log-in / Sign-up']").first()

    let signin = page.getByText('Log-in / Sign-up').first()

    // Validate the login button is visible
    await expect(signin).toBeVisible()

    //click on the login button
    await signin.click()

    // let login_url = await page.url()

    // Validate the URL after clicking the login button
    // await expect(login_url).toContain('login')

    let email_field = page.locator('#login-email')
    let password_field = page.locator('#login-password')

    // Validate the URL after clicking the login button
    await expect(email_field).toBeVisible()

    //enter email and password
    await email_field.fill('test@gmail.com')
    await password_field.fill('Test@123')

    let signin_button = page.locator("//button[@type='submit']")

    await signin_button.click()

    let error_msg = page.getByRole('alert')

    const error_text = 'Invalid email or password'

    // Validate the error message is displayed
    await expect(error_msg).toBeVisible()
    await expect(error_msg).toHaveText(error_text)


})

test('validate checkbox and radio button', async ({page}) => {

    await page.goto('/')

    let signin = page.getByText('Log-in / Sign-up').first()

    // click on the login button
    await signin.click()    

    let create_account_link = page.locator("//a[text() = 'Create one']")

    await expect(create_account_link).toBeVisible()

    //click on the create account link
    await create_account_link.click()

    let create_account_header = page.getByText('Create your account')

    let checkbox = page.locator("input[name='marketingOptIn']")

    //click on the checkbox
    await checkbox.check()

    // Validate the checkbox is checked
    await expect(checkbox).toBeChecked()

    //page backward navigation
    await page.goBack()

    let signin_button = page.locator("//button[@type='submit']")

    await expect(signin_button).toBeVisible()

    // page forward navigation
    await page.goForward()

    await expect(create_account_header).toBeVisible()

    //page refresh navigation
    await page.reload()


    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    let standard_radio_button = page.locator('input[value="standard"]')

    //click on the radio button
    await standard_radio_button.check()

    // Validate the radio button is checked
    await expect(standard_radio_button).toBeChecked()

 
})

test('validate dropdown', async ({page}) => {

    /*await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const combo_box = page.locator('#comboBox')

    await expect(combo_box).toBeVisible()

    // Open the dropdown
    await combo_box.click()

    const dropdown = page.locator('#dropdown').first()
    await expect(dropdown).toBeVisible()

    // Select Item 5 from the dropdown
    await dropdown.getByText('Item 5', {exact: true}).click()

    await expect(combo_box).toHaveValue('Item 5') */

    //selecting drop down which is select tag

    await page.goto('https://demoqa.com/select-menu')

    let old_style_select_menu = page.locator('#oldSelectMenu')

    //click on the dropdown
    await old_style_select_menu.click()

    //selecting values from the dropdown using index
    let dropdown_value = await old_style_select_menu.selectOption({index:2})

    let selected_value = await old_style_select_menu.inputValue()

    await expect(selected_value[2]).toBe(dropdown_value[2])


    await old_style_select_menu.click()

    //select the value from the dropdown using label
    dropdown_value = await old_style_select_menu.selectOption({label:'Voilet'})

    // selected_value = await old_style_select_menu.inputValue()

    // await expect(old_style_select_menu.filter({text: 'Voilet'})).toHaveText('Voilet')

    await expect(old_style_select_menu.locator('option:checked')).toHaveText('Voilet')

    //select the value from the dropdown using value
    dropdown_value = await old_style_select_menu.selectOption('Blue')

    await expect(old_style_select_menu.locator('option:checked')).toContainText('Blue')

    
})

