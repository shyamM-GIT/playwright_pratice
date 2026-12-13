import { test, expect, Page } from '@playwright/test';
const url='https://sdetqa.vercel.app/autoplay'

test.describe('File Upload',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()    
    })

    test('Download file', async ({page})=>{
        const [filedownload]=await Promise.all([
            page.waitForEvent('download'),
            page.getByRole('button',{name:'Download File'}).click()
        ])

        expect(filedownload.suggestedFilename()).toContain('sample.txt')

        const downloadPath='C:/Users/lenovo/OneDrive/Desktop/Shyam/Personal/sample.txt'
        await filedownload.saveAs(downloadPath)
        
        

    })

})