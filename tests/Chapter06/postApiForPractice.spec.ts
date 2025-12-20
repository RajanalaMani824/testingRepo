import {test,expect,request} from "@playwright/test"
import { getApiREquest3 } from "../../helperTsFiles/dynamicHelperApi3"

test.use({
    baseURL:process.env.BASE_API_URL
})

test('type safety post api request',async({request})=>{

    const apiRequest3=await getApiREquest3('mani2','rajanala2',1000,true, 'breakfast','10-02-2025','10-02-2025');
    const apiResponse3=await request.post('/booking',{data:apiRequest3})

    const apiresBody=await apiResponse3.json();

    const bookingId=await apiresBody.bookingid;

    const getBookingDetails=await request.get(`/booking/${bookingId}`);

    const getAPiJsonBody=await getBookingDetails.json();

    console.log(getAPiJsonBody)


})