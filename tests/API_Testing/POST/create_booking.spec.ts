import { test, expect, Page,request } from '@playwright/test'

const BASE_URL="https://restful-booker.herokuapp.com"

test("create new booking", async({page,request})=>{
const requestPayload= {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

const response= await request.post
        (`${BASE_URL}/booking`,
            {
                data:requestPayload
        })

const resp=await response.json()
console.log(resp)
expect(response.status()).toBe(200)
expect(response.statusText()).toBe('OK')
const booking=resp.booking.bookingdates
expect(booking).toMatchObject(requestPayload.bookingdates)

})