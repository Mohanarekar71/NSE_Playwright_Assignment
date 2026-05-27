import { test } from '@playwright/test';

test('Console errors', async({page})=>{

page.on(
'console',
msg=>{

if(msg.type()==='error'){

console.log(
'Console Error:',
msg.text()
);

}

}
);

await page.goto(
'https://www.nseindia.com/market-data/live-equity-market'
);

});