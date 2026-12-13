import { test, expect } from '@playwright/test';

const url='https://demowebshop.tricentis.com/'

test.describe('Dropdown',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByAltText('Tricentis Demo Web Shop')).toBeVisible()
    })

    test('TC 1 : Dropdown',async({page})=>{
        const books=await page.getByText('Books',{exact:true}).last()
       
        await books.click()
        //sorting dropdown
        const options=page.locator('#products-orderby')
        await options.selectOption({label:'Price: High to Low'})

        //filet by price
        await page.getByText('50.00').last().click()
        await page.getByText('Science',{exact:true}).click()
        
    })

    
    test('TC 2: Array of locators',async({page})=>{
        const products=page.locator('.product-title')

        const productCount = await products.count()
        for (let i = 0; i < productCount; i++) {
            const p =await products.nth(i)
            console.log(await p.allInnerTexts())
        }
       
        
    })

})
