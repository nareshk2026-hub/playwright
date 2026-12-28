import { expect} from '@playwright/test';

// @ts-check

export class AlertsPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // this.alertWithOkButton = page.locator("//a[text()='Alert with OK ']")
        // this.openAlert_button = page.locator('//button[@onclick="alertbox()"]')
        this.alert_button = page.locator('#alertButton')


    }

    async open_alerts_page() {
        await this.page.goto('https://vinothqaacademy.com/alert-and-popup/');
    }

    async accept_alert() {
        this.page.once('dialog', async (dialog) => {
            expect(dialog.message()).toBe('I am an alert box!');
            console.log('Alert message:', dialog.message());
            await dialog.accept();
        });

        await this.page.locator('button[name="alertbox"]').click();
    }

    async accept_confirmation_alert() {
        this.page.once('dialog', async (dialog) => {
            expect(dialog.message()).toBe('Confirm pop up with OK and Cancel button');
            console.log('Confirmation message:', dialog.message());
            await dialog.dismiss();
        });

        await this.page.locator('button[name="confirmalertbox"]').click();
    }

      async enter_text_in_alert() {
        this.page.once('dialog', async (dialog) => {
           await dialog.accept("My dialog message")
        });

        await this.page.locator('button[name="promptalertbox1234"]').click();
    }
}

export default AlertsPage;