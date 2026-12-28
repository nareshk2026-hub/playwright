import { test, expect} from '@playwright/test';
import path from 'node:path';


test('file uploading and downloading @smoke', async ({page}) => {


    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')

    const title = page.locator('//h2[text()="Upload Files"]')

    await title.scrollIntoViewIfNeeded()

    const chooseFile = page.locator('#singleFileInput')

    const upload_button = page.getByRole('button', { name: 'Upload Single File' })

    const filePath = path.resolve(process.cwd(), 'uploadFile', 'sample.txt');

    await chooseFile.setInputFiles(filePath)

    await upload_button.click()

    const successMessage = page.locator('#singleFileStatus')

    await expect(successMessage).toBeVisible()
    await expect(successMessage).toContainText('sample.txt')


    // multiple file upload

    const chooseMultipleFile = page.locator('#multipleFilesInput')

    const uploadMultiple_button = page.getByRole('button', { name: 'Upload Multiple File' })

    const filePaths = [
        path.resolve(process.cwd(), 'uploadFile', 'sample.txt'),
        path.resolve(process.cwd(), 'uploadFile', 'sample2.txt'),
        path.resolve(process.cwd(), 'uploadFile', 'sample3.txt')
    ];

    await chooseMultipleFile.setInputFiles(filePaths)

    await uploadMultiple_button.click()

    const successMultipleMessage = page.locator('#multipleFilesStatus')

    await expect(successMultipleMessage).toBeVisible()
    await expect(successMultipleMessage).toContainText('sample.txt')
    await expect(successMultipleMessage).toContainText('sample2.txt')
    await expect(successMultipleMessage).toContainText('sample3.txt')
    

})