import { test, expect } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'

test.describe('Dropdown',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('TC 1 : Dropdown',async({page})=>{
        const select=page.locator('#country')

        await select.selectOption('USA')
        await expect(select).toContainText('USA')
    })

    test('TC 2 : Dropdown using different methods',async({page})=>{
        const select=page.locator('#country')

        await select.selectOption({label:'USA'})
        await expect(select).toHaveValue('usa')

        await select.selectOption({index:3})
        await expect(select).toHaveValue('germany')
    })

    test('TC 3 : Validate dropdown options',async({page})=>{
        const dropdown=page.locator('#country')

        const options=dropdown.locator('option')
        await expect(options).toHaveCount(5)

    })

    test.only('TC 4 : Mutli Select dropdown options',async({page})=>{
        const dropdown=page.locator('#colors')
        await expect(dropdown).toBeVisible()
        await expect(dropdown).toHaveValue('blue')

        //by labels
//        await dropdown.selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}])
        
        //by values
//        await dropdown.selectOption([{value:'red'},{value:'green'},{value:'yellow'}])

        //by index
        await dropdown.selectOption([{index:0},{index:2},{index:3}])
        await page.screenshot()

    })

    test('TC 5: Sorting the options from dropdown', async({page})=>{
        const options=await page.locator('#sorted option').allTextContents()
        console.log(options)
        const originalArray=options
        
        originalArray.sort()
        


    })

})
