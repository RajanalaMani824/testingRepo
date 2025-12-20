import { test, expect } from '@playwright/test';
import { getPostApiRequest } from '../../helperTsFiles/dynamicHelperAPI';
import { faker } from '@faker-js/faker'
import { getApiPostRequestBody2 } from '../../helperTsFiles/dynamicHelperApIForPost2';

test.use({
    baseURL: process.env.BASE_API_URL
})
test('create api request', async ({ request }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const additionalDetails = faker.commerce.product()
    const postApiRequestForTypes = await getPostApiRequest(firstName, lastName, 1000, true, additionalDetails, '10-02-2025', '10-02-2025')
    const postApiResponse = await request.post('/booking', { data: postApiRequestForTypes });
    const apiresJson = await postApiResponse.json();


    console.log(JSON.stringify(apiresJson, null, 2))
    expect(postApiResponse.status()).toBe(200)
    expect(postApiResponse.statusText()).toBe('OK')
    // expect(postApiResponse.headers()['content-type']).toBe('application/json')

    //validate keys
    expect(apiresJson.booking).toHaveProperty('firstname')
    expect(apiresJson.booking).toHaveProperty('lastname')

    //validate api response body


});

test('post practise', async ({ request }) => {

    const postRequest = await getPostApiRequest('firstName', 'lastName', 1000, true, 'additionalDetails', '10-02-2025', '10-02-2025');
    const postResponse = await request.post('/booking', { data: postRequest });
    const resJson = await postResponse.json()

    console.log(resJson)



})

test('api post response ', async ({ request }) => {
    const postApiforTypeSafety = await getPostApiRequest('mani', 'rajanala', 1000, true, 'breakfast', '10-02-2025', '10-02-2025');
    const postApiRequest = await request.post('/booking', { data: postApiforTypeSafety });
    const myJsonBody = await postApiRequest.json();
    console.log(myJsonBody)
});

test('my post api final test', async ({ request }) => {
    const apirequestForTypeSafetyPayload = await getApiPostRequestBody2('mani2', 'rajanala2', 1000, true, 'breakfast', '10-02-2025', '10-02-2025');
    const apiResponse = await request.post('/booking', { data: apirequestForTypeSafetyPayload })
    const apiJsonResponse = await apiResponse.json();
    console.log(apiJsonResponse)

    //testing get API
    const getBookingId = await apiJsonResponse.bookingid;

    const getApiResponse = await request.get(`/booking/${getBookingId}`)
    const getApiResponseInJson = await getApiResponse.json()
    console.log(getApiResponseInJson, 'getApi res')
})