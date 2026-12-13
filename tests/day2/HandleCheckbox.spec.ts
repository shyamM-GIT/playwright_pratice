import { test, expect } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'


test.describe('Data entry',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('check box validation', async({page})=>{
        const sunday=page.getByLabel('Sun')
        await sunday.check()
    })

    test('Select all the check boxes', async({page})=>{
        const allDays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

        //check
        for(const check of allDays){
            await page.getByLabel(check).check()
            await expect(page.getByLabel(check)).toBeChecked()         
        }
        
        //uncheck
        for(const day of allDays){
        const check=page.getByLabel(day)
            if(await check.isChecked()){
                await check.uncheck()
                await expect(check).not.toBeChecked()
            }
            else{
                await check.check()
                await expect(check).toBeChecked()
            }         
        }
    })

    test.only('checkbox using index',async({page})=>{
        
    })

})