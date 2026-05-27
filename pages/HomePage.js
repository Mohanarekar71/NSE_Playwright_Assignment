import { expect } from '@playwright/test';

export default class HomePage {

    constructor(page){
        this.page = page;
    }

    async navigate(){

        await this.page.goto(
            'https://www.nseindia.com/market-data/live-equity-market',
            {
                waitUntil:'domcontentloaded'
            }
        );

    }

    async verifyMarketLoaded(){

        await expect(
            this.page.locator('body')
        ).toContainText(
            'Live Equity Market'
        );

    }

}