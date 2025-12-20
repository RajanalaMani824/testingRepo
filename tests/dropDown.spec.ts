import { test, expect, chromium, firefox } from '@playwright/test';

test('get started link', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  await page.locator('#country').selectOption({ index: 2 })// from index

  //check all the options from the drop down

  //  const options= await page.locator('#country option');
  //  await expect(options).toHaveCount(12)

  const options3 = await page.$$('#country option')
  for (let op of options3) {
    await page.waitForTimeout(2000)
    await page.locator('#country').selectOption(op)

    await page.locator("//div[@role='text']//span")
  }
});

test('handling two browsers at a time', async ({ }) => {

  const browser1 = await chromium.launch();
  const browser2 = await firefox.launch();

  const context1 = await browser1.newContext();
  const context2 = await browser2.newContext();

  const page1 = await context1.newPage();
  const page2 = await context2.newPage();

  await page1.goto('www.google.com');
  await page2.goto('www.google.com');

})
