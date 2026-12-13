import { test, expect, Page } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'

async function selectDate(page:Page,year:string,month:string,day:string,isfuture:boolean){
    while(true){
        const currentMonth= await page.locator('.ui-datepicker-month').innerText()
        const currentYear=await page.locator('.ui-datepicker-year').innerText()

        if(currentMonth===month && currentYear===year){
            break;
        }
        if(isfuture){
            await page.locator('.ui-icon.ui-icon-circle-triangle-e').click()
        }
        else{
            await page.locator('.ui-icon.ui-icon-circle-triangle-w').click()
        }

    }
}


test.describe('Date Picker',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test.only('TC 01 : JQuery datepicker', async({page})=>{
        const fillDate=page.locator('#datepicker1').first()
        await page.locator('#datepicker1').first().isVisible()

        // await fillDate.fill('10/10/2026')
        // await page.waitForTimeout(5000)

        let year='2027'
        let month='December'
        let day='10'
        let isfuture=true
        await selectDate(page,year,month,day,isfuture)
        await page.waitForTimeout(5000)
    })

    test('TC 02 : JQuery datepicker', async({page})=>{
        const fillDate=page.locator('#datepicker1').first()
        await page.locator('#datepicker2').first().isVisible()

        await fillDate.fill('10/10/2026')
    })

})