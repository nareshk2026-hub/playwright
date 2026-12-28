// @ts-check

export class CalendarPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        this.open_cal = page.locator('div[aria-label="Select date of journey"]')
        
        
    }

    async open_application() {
        await this.page.goto('https://www.redbus.in/');
        await this.page.waitForLoadState('domcontentloaded')
    }

    async select_date(days_count = 2) {

        const currentDate = new Date();

        console.log(currentDate)

        const my_desired_date = new Date(currentDate);

        console.log(my_desired_date)

        my_desired_date.setDate(currentDate.getDate() + days_count);

        await this.open_cal.click({ force: true });

        const availableDate = my_desired_date.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
        const dateButton = this.page.getByRole('button', {
            name: availableDate,
            exact: true,
        });

        await dateButton.waitFor({ state: 'visible' });
        await dateButton.click();

    }


}

export default CalendarPage;