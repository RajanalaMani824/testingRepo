// import {test} from '@playwright/test'
// import { getApiPostRequestBody2 } from '../../helperTsFiles/dynamicHelperApIForPost2';
// import tokenGenerate from '../../test-data/api_requests/TokoenGenerateRequestBody.json';
// import putApiREquest from '../../test-data/api_requests/putApiRequest.json'
// test.use({
//     baseURL:process.env.BASE_API_URL
// })
// test('get api by query params',async({request})=>{ 
//     const requestBody=await getApiPostRequestBody2('mani2','rajanala2',1000,true, 'breakfast','10-02-2025','10-02-2025')
//     const postApIRes = await request.post('/booking', { data: requestBody });
//     const jsonBodyOfRes=await postApIRes.json();

//     //testing get api by response
//     const  getApiResponse=await request.get('/booking',{
//         params:{
//             firstname:jsonBodyOfRes.booking.firstname,
//             lastname:jsonBodyOfRes.booking.lastname
//         }
//     })

//     const getApiJsonRes=await getApiResponse.json();
//     console.log(getApiJsonRes);

//     //generate token

//     const tokenResponseApi=await request.post('/auth',{ data:tokenGenerate});

//     const jsonResOfToken=await tokenResponseApi.json();
//     const token1=jsonResOfToken.token

//     const pathApiResponse=await request.put(`/booking/${jsonBodyOfRes.bookingid}`,{
//         headers:{
//             "Content-Type":'application/json',
//             "Cookie": `token=${token1}`
//         },
//         data: putApiREquest 
        
//     })
//     const jsonPutApiResponse=await pathApiResponse.json();
//     console.log(jsonPutApiResponse)

//     const requestBody2=await getApiPostRequestBody2('mani2','rajanala2',1000,true, 'breakfast','10-02-2025','10-02-2025');
//     const responseBody2=await request.post('/booking', {data:requestBody2});

//     const respJson=await responseBody2.json();

//     const getApiResponse2=await request.get('booking',{
//         params:{
//             firstname:jsonBodyOfRes.booking.firstname,
//             lastname:jsonBodyOfRes.booking.lastname
//         }
//     }) 

//     const apiGetJson=await getApiResponse2.json();

//     const tokenApi=await request.post('/booking',{
//         data: tokenGenerate
//     })
//     const tokenResp=await tokenApi.json();
//     const token2=await tokenResp.token;

//     const putApiResp=await request.put('/booking',{
//         headers:{
//             "Content-Type":'Application/json',
//             "Authorization": "Bearer"+token2
//         },
//         data: requestBody2
//     })
//    const jsonPutApiResponse2=await pathApiResponse.json();
//     console.log(jsonPutApiResponse2)

// })