import { test, expect } from "@playwright/test";

test.only('test the mock data', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
        const json = [
            { name: 'mani rajanala', id: 13 },
            { name: 'rajanala', id: 14 },
            { name: 'mani', id: 15 }
        ]
        await route.fulfill({ json })
    })
    await page.goto('https://demo.playwright.dev/api-mocking/')

    await expect(page.getByText('mani rajanala', { exact: true })).toBeVisible()
    await expect(page.getByText('rajanala', { exact: true })).toBeVisible()
    await expect(page.getByText('mani', { exact: true })).toBeVisible()
})

test.only('api request mocking in get', async ({ page }) => {
    await page.route('*/**/api/v1/fruits/', async (route) => {
        const json = [
            { name: 'mani rajanala', id: 12 },
            { name: 'mani', id: 13 }
        ];
        await route.fulfill({ json })
    });
    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.getByText('mani', { exact: true })).toBeVisible()
})

test.only('api response mocking', async ({ page }) => {
    await page.route('*/**/api/v1/fruits/', async (route) => {

        let response = await route.fetch();
        let json = await response.json();

        json.push({ name: 'mani', id: 13 });
        json.push({ name: 'rajanala mani', id: 14 })

        route.fulfill({ response, json })
    });

    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('mani', { exact: true })).toBeVisible()
})

test.only('api response mocking22 ', async ({ page }) => {

    await page.route('*/**/api/v1/fruits', async (route) => {
        const response = await route.fetch();
        let json = await response.json();

        json.push({ name: 'mani rajanala', id: 13 });
        json.push({ name: 'mani rajanala', id: 14 });

        await route.fulfill({ response, json })

    })

    await page.goto('https://demo.playwright.dev/api-mocking/');
     
    await page.waitForTimeout(10000)
    await page.mouse.wheel(0, 1000); // scroll down

   await page.mouse.wheel(1,1000)

    await expect(page.getByText('mani rajanala', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('mani rajanala',{exact:true}).nth(1)).toBeVisible()
})