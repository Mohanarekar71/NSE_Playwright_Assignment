import { test, expect } from '@playwright/test';

test('Browser refresh validation', async ({ page }) => {

    await page.goto(
        'https://www.nseindia.com/market-data/live-equity-market'
    );

    await page.reload();

    await expect(page)
    .toHaveURL(/live-equity-market/);

});