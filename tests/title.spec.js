import { test, expect } from '@playwright/test';

test('Validate page title', async ({ page }) => {

    await page.goto(
        'https://www.nseindia.com/market-data/live-equity-market'
    );

    await expect(page)
    .toHaveTitle(/NSE/);

});