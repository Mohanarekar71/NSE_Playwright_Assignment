import { test, expect } from '@playwright/test';

test('NSE logo visible', async ({ page }) => {

    await page.goto(
        'https://www.nseindia.com/market-data/live-equity-market'
    );

    const logo = page.locator('img');

    await expect(
        logo.first()
    ).toBeVisible();

});