import { test, expect, Page } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'

test.describe('Date Picker',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()    
    })

    test('Alert',async({page})=>{

        page.on('dialog', dialog => {
            expect(dialog.type()).toBe('alert')
            console.log(dialog.message())
            expect(dialog.message()).toContain('Simple alert!')
            dialog.accept()
        })
        await page.waitForTimeout(5000)
        await page.getByRole('button',{name:'Simple'}).first().click()
        await page.waitForTimeout(5000)
    })

    test('Confirm',async({page})=>{
        page.on('dialog', dialog => {
            expect(dialog.type()).toBe('confirm')
            expect(dialog.message()).toContain('Confirm?')
            console.log(dialog.message())
            dialog.dismiss()
        })
    
        await page.waitForTimeout(5000)
        await page.getByRole('button',{name:'Confirm'}).click()
        await page.waitForTimeout(5000)
    })

    test.only('Prompt',async({page})=>{
        page.on('dialog', dialog => {
           
            if(dialog.type()==='prompt'){
                dialog.accept('Welcome')
                //expect(dialog.message()).toContain('Hello Welcome')
                console.log(dialog.message())
            }
            else if(dialog.type()==='alert'){
                dialog.accept()
            }
             
        })

        await page.getByRole('button',{name:'Prompt'}).click()
        await page.waitForTimeout(5000)
    })
})