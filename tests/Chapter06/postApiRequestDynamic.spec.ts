import { test, expect } from '@playwright/test';
import {formatApiRequest} from '../../helperTsFiles/dynamicHelperAPI';
import dynamicApiData from '../../test-data/api_requests/Dynamic_Post_Api_Request.json';
import path from 'path';
import fs from 'fs';
import {faker} from '@faker-js/faker'

test.use({
    baseURL:process.env.BASE_API_URL
})
test('create api request', async ({ request }) => {

    const filePath= path.join(__dirname,'../../test-data/api_requests/Dynamic_Post_Api_Request.json');
    const jsonTemplate=fs.readFileSync(filePath,'utf-8')

    const firstName= faker.person.firstName();
    const lastName= faker.person.lastName();
    const additionalDetails= faker.commerce.product()
    const values=[firstName,lastName,additionalDetails];

   const postApiRequest= await formatApiRequest(jsonTemplate,values)

    const postApiResponse=await request.post('/booking',{data: JSON.parse(postApiRequest)});
    const apiresJson=await postApiResponse.json();
    console.log(JSON.stringify(apiresJson,null,2))

    expect(postApiResponse.status()).toBe(200)
    expect(postApiResponse.statusText()).toBe('OK')
    // expect(postApiResponse.headers()['content-type']).toBe('application/json')

    //validate keys
    expect(apiresJson.booking).toHaveProperty('firstname')
    expect(apiresJson.booking).toHaveProperty('lastname')

    //validate api response body


});