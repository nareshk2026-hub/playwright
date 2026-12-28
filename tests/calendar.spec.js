import {CalendarPage} from '../pages/calendar';
import {test, expect} from '@playwright/test';


test('Calendar Validation', async ({page}) => {

    const calendarPage = new CalendarPage(page);

    await calendarPage.open_application()

    
    
    await calendarPage.select_date()


})

test('Calendar Validation', async ({page}) => {

    const calendarPage = new CalendarPage(page);

    await calendarPage.open_application()

    
    
    await calendarPage.select_date()


})