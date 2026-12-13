import { test, expect } from '@playwright/test';


const url='https://sdetqa.vercel.app/autoplay'


test.describe('Data entry',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('TC 1 Page load validation',async({page})=>{
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test.only('TC 2 Input Field Validation',async({page})=>{
        const fullName=page.getByLabel('Full name')
        const Email=page.getByLabel('Email')
        const Phone=page.getByLabel('Phone')
        const Address=page.getByLabel('Address')

        await expect(fullName).toBeVisible()
        await expect(Email).toBeVisible()
        await expect(Phone).toBeVisible()
        await expect(Address).toBeVisible()

        await fullName.fill('Shyam')
        await expect(fullName).toHaveValue('Shyam')

        await Email.fill('QA@example.com')
        await expect(Email).toHaveValue('QA@example.com')

        await Phone.fill('+91 6301335081')
        await expect(Phone).toHaveValue('+91 6301335081')

        await Address.fill('Flat 402, Gachibowli, Hyderabad')
        await expect(Address).toHaveValue('Flat 402, Gachibowli, Hyderabad')

        await expect(page.getByText('Male',{exact:true})).toBeVisible()
        await expect(page.getByText('Male',{exact:true})).toBeEnabled()
  
        await expect(page.getByRole('checkbox',{name:'mon'})).toBeEnabled()

    })

})