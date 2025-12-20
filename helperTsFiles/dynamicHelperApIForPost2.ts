export async function getApiPostRequestBody2(fname:string,lname:string,price:number,
   depositpaid:boolean, additionalneeds:string,checkin:string,checkout:string) {
   const apiRequest:BookingApi2={
   firstname: fname,
    lastname: lname,
    totalprice: price,
    depositpaid: depositpaid,
    bookingdates: {
        checkin: checkin,
        checkout: checkout
    },
    additionalneeds: additionalneeds
    } 
    return apiRequest; 
}