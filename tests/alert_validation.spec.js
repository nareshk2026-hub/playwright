import {AlertsPage} from '../pages/alerts_page';
import {test, expect} from '@playwright/test';

test('Alert Validation', async ({page}) => {

    const alertsPage = new AlertsPage(page);

    // Navigate to the alerts page
    await alertsPage.open_alerts_page()

    // await alertsPage.accept_alert()
    await alertsPage.enter_text_in_alert()
})

