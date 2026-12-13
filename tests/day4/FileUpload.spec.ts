import { test, expect, Page } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'

test.describe('File Upload',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()    
    })

    test('File Upload ',async({page})=>{
        await page.locator('#singleFileInput').setInputFiles("C:/Users/lenovo/OneDrive/Desktop/Shyam/Personal/Shyam_Kumar_JPMC.pdf")
        await page.pause()
    })

    test.only('Multiple files ',async({page})=>{
        await page.locator('#singleFileInput').setInputFiles("C:/Users/lenovo/OneDrive/Desktop/Shyam/Personal/Shyam_Kumar_JPMC.pdf")
        
        await page.getByRole('button',{name:'Upload Single File'}).click()
        const status=await page.locator('#singleFileStatus').innerText()

        console.log(status)
        await page.pause()
    })

})