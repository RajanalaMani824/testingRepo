import {test} from '@playwright/test'
import { getApiPostRequestBody2 } from '../../helperTsFiles/dynamicHelperApIForPost2';

test.use({
    baseURL:process.env.BASE_API_URL
})
test('get api by query params',async({request})=>{
    const requestBody=await getApiPostRequestBody2('mani2','rajanala2',1000,true, 'breakfast','10-02-2025','10-02-2025')
    const postApIRes = await request.post('/booking', { data: requestBody });
    const jsonBodyOfRes=await postApIRes.json();

    //testing get api by response
    const  getApiResponse=await request.get('/booking',{
        params:{
            firstname:jsonBodyOfRes.booking.firstname,
            lastname:jsonBodyOfRes.booking.lastname
        }
    })

    const getApiJsonRes=await getApiResponse.json();
    console.log(getApiJsonRes)
})