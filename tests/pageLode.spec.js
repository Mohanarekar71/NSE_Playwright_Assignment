import { test, expect } from '@playwright/test';

test('NSE Page Loaded', async ({ page }) => {

    await page.goto(
        'https://www.nseindia.com/market-data/live-equity-market',
        { waitUntil: 'domcontentloaded' }
    );

    await expect(page).toHaveTitle(/NSE/i);

});