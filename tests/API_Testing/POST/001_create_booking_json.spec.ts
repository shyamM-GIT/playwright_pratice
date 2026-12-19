import { test, expect, Page,request } from '@playwright/test'
import fs from 'fs'

const BASE_URL="https://restful-booker.herokuapp.com"

test("create new booking", async({page,request})=>{

    //Read data from JSON
    const jsonFile='test-data/create_booking.json'

const requestPayload=JSON.parse(fs.readFileSync(jsonFile,'utf-8'))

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
expect(booking).toMatchObject(requestPayload.bookingdates)

//validate booking fields
expect(resp).toHaveProperty('booking')

})