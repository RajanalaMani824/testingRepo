
export async function getApiREquest3(fname: string, lname: string, ttprice: number, depositPaid: boolean, checkin: string, checkout: string, additionalneed: string) {

    const getRequestData: BookingApi3 = {
        firstname: fname,
        lastname: lname,
        totalprice: ttprice,
        depositpaid: depositPaid,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: additionalneed
    };
    return getRequestData;

}
