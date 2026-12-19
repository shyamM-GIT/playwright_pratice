import { test, expect, Page,request } from '@playwright/test'
import { faker } from '@faker-js/faker';
import fs from 'fs'
import {DateTime} from 'luxon'

const BASE_URL="https://restful-booker.herokuapp.com"

test("create new booking", async({page,request})=>{


    const firstname=faker.person.firstName()
    const lastName=faker.person.lastName()
    const totalprice=faker.number.int({min:100,max:500})
    const depositpaid=faker.datatype.boolean()

    const checkin=DateTime.now().toFormat("dd-MM-yyyy")
    const checkout=DateTime.now().plus({day:2}).toFormat("dd-MM-yyyy")

    const requestPayload= {
        "firstname" : firstname,
        "lastname" : lastName,
        "totalprice" : totalprice,
        "depositpaid" : depositpaid,
        "bookingdates" : {
            "checkin" : checkin,
            "checkout" : checkout
        },
        "additionalneeds" : "Breakfast"
    }
    
    const bookingdates=faker
    const response= await request.post
        (`${BASE_URL}/booking`,
            {
                data:requestPayload
    })

    //print response
    const resp=await response.json()
    console.log(resp)

    //Validate response
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe('OK')
    const booking=resp.booking.bookingdates
//    expect(booking).toMatchObject(requestPayload.bookingdates)

    //validate booking fields
    expect(resp).toHaveProperty('booking')

})