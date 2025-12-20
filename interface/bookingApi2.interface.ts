interface BookingApi2{
    "firstname": string,
    "lastname": string,
    "totalprice": number,
    "depositpaid": boolean,
    "bookingdates":DatesInterFace2,
    "additionalneeds": string
}
interface DatesInterFace2{
     "checkin": string,
     "checkout": string
}