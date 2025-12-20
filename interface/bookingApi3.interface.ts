interface BookingApi3{

    "firstname":string,
    "lastname":string,
    "totalprice":number,
    "depositpaid": boolean,
    "bookingdates":DatesInterFace3,
    "additionalneeds": string
}

interface DatesInterFace3{
     "checkin": string,
     "checkout": string
}