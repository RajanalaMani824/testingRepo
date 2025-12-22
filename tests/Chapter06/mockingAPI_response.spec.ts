// import { test, expect } from '@playwright/test';
// import loginResponse from '../../fixtures/login-success.json';

// test('stub POST login using fixture', async ({ page }) => {

//   await page.route('**/api/login', async (route, request) => {

//     // optional: validate request payload
//     const body = request.postDataJSON();
//     expect(body.username).toBe('mani');

//     await route.fulfill({
//       status: 200,
//       contentType: 'application/json',
//       body: JSON.stringify(loginResponse)
//     });
//   });

//   await page.goto('/login');
//   await page.fill('#username', 'mani');
//   await page.fill('#password', 'password');
//   await page.click('#loginBtn');

//   await expect(page.locator('text=Welcome Mani')).toBeVisible();
// });

// // import products from './fixtures/products.json';

// // await page.route('**/api/products', async (route) => {
// //   await route.fulfill({
// //     status: 200,
// //     contentType: 'application/json',
// //     body: JSON.stringify(products)
// //   });
// // });
