import { test, expect } from '@playwright/test'

test('mocking api by request', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
        const json = [
            { name: 'playwright by testers talk', id: 14 },
            { name: 'javascript by testers talk', id: 15 },
            { name: 'html by testers talk', id: 15 }
        ];
        await route.fulfill({ json })
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('playwright by testers talk')).toBeVisible()
    await expect(page.getByText('javascript by testers talk')).toBeVisible()
    await expect(page.getByText('html by testers talk')).toBeVisible()
});

test('api mocking for request', async ({ page }) => {
    await page.route('*/**/api/mocking', async (route) => {
        const json = [
            { name: 'testers talk', id: 12 },
            { name: 'testers talk', id: 12 }
        ];
        await route.fulfill({ json })
    })

    await page.goto('https://demo-playwright-dev/api-mocking')
    await expect(page.getByText('playwright by testers talk')).toBeVisible()
    await expect(page.getByText('javascript by testers talk')).toBeVisible()
    await expect(page.getByText('html by testers talk')).toBeVisible()

})

test('mocking api response',async({page})=>{
    await page.route('*/**/playwright-dev/fruits',async (route)=>{
        const response=await route.fetch();
        const json=await response.json();
        json.push({name:'playwright',id:14})
        json.push({name:'cypress', id:15})
        await route.fulfill({response,json})
    })
});

test('api request mocking2',async ({page})=>{
    await page.route('**/fruits',async (route)=>{
        const json=[
            {name:'mani',id:14}
        ]
        await route.fulfill({json})
    })
    await page.goto('url')
});

test('mock api response2',async({page})=>{

    await page.route('**/fruits',async (route)=>{
        const response=await route.fetch();
        const json=await response.json();
        json.push({name:'mani',id:14})

    })

    await page.goto('/url');

    //assertions here we can write
    
    await expect(page.getByText('mani')).toBeVisible()
    
})

test('mocking from HAR file',async ({page})=>{

    await page.routeFromHAR('./har/fruits.har',{
        url:'*/**/api/v1/fruits',
        update:true
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('Strawberry')).toBeVisible(); 

})

test('api mocking HAR file 2',async ({page})=>{

    page.routeFromHAR('./har/fruits.har',{
        url:'*/**/api/v1/fruits',
        update:true
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.getByText('Strawberry')).toBeVisible(); 
    

})