import { test, expect } from '@playwright/test';

const url='https://datatables.net/examples/basic_init/zero_configuration.html'


test.describe('Static Webtable',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByAltText('DataTables logo').first()).toBeVisible()
    })

    test('TC 01: Extract data from dynamic locator',async({page})=>{
        const rows=page.locator('#example tbody tr')
        const nextButtonLocator=page.getByRole('list',{name:'Next'})
        
        console.log(await nextButtonLocator.count())

    })

})