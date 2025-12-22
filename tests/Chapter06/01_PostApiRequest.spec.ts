// import { test, expect } from '@playwright/test';
// import postAPIRequest from '../../test-data/api_requests/POST_API_Request.json';
// test.use({
//     baseURL:process.env.BASE_API_URL
// })
// test('create api request', async ({ request }) => {
 
//     const postApiResponse=await request.post('/booking',{data: postAPIRequest});
//     const apiresJson=await postApiResponse.json();
//     console.log(JSON.stringify(apiresJson,null,2))
//     expect(postApiResponse.status()).toBe(200)
//     expect(postApiResponse.statusText()).toBe('OK')
//     expect(postApiResponse.headers()['content-type']).toBe('application/json')

//     //validate keys
//     expect(apiresJson.booking).toHaveProperty('firstname')
//     expect(apiresJson.booking).toHaveProperty('lastname')

//     //validate api response body


// });