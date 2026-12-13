import { test, expect } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'


test.describe('Static Webtable',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('validations',async({page})=>{
        const table=page.locator('table').first()
        const headers=table.locator('thead th')
        const rows=table.locator('tbody tr')

        await expect(headers).toHaveCount(5)
        await expect(rows).toHaveCount(4)

        const countRows=await rows.count()
        for(let i=0;i<countRows;i++){
            const rowText=await rows.nth(i).innerText()
            if(rowText.includes('Mouse')){
                await expect(rows.nth(i)).toContainText('Mouse')
                const cols=await rows.nth(i).locator('td')
                console.log(await cols.allInnerTexts())

            }
        }
    })

    
    test('TC 2 : Pick the product',async({page})=>{
        const table=page.locator('table').first()
        const headers=table.locator('thead th')
        const rows=table.locator('tbody tr')

        await expect(headers).toHaveCount(5)
        await expect(rows).toHaveCount(4)

        const countRows=await rows.count()
        for(let i=0;i<countRows;i++){
            const rowText=await rows.nth(i).innerText()
            const cols=await rows.nth(i).locator('td')

            const colsCount=await cols.count()
            for(let j=0;j<colsCount;j++){
                 const col=await cols.nth(j).innerText()
                 if(col.includes('In Stock')){
                    console.log(await cols.first().innerText())
                 }
            }
        }
    })

       test('TC 3 : Extract table data in to Array',async({page})=>{
        const table=page.locator('table').first()
        const headers=table.locator('thead th')
        const rows=table.locator('tbody tr')

        await expect(headers).toHaveCount(5)
        await expect(rows).toHaveCount(4)

        const countRows=await rows.count()
        const tableData:string[][]=[]

        for(let i=0;i<countRows;i++){
            const cells=await rows.nth(i).locator('td').allInnerTexts()
            tableData.push(cells)
            console.log(`Row ${i+1} : `+ cells)
        }

        let stock=[]
        for(let j=0;j<tableData.length;j++){
            const stockvalue=parseInt(tableData[j][3])
            if(stockvalue>0){
                stock.push(tableData[j][0])
            }
        }
        console.log('Product having more than 0 stock : '+stock)

    })

    test('TC 4 : Count number of products in stock',async({page})=>{
        const table=page.locator('table').first()
        const headers=table.locator('thead th')
        const rows=table.locator('tbody tr')

        await expect(headers).toHaveCount(5)
        await expect(rows).toHaveCount(4)

        const countRows=await rows.count()
        const tableData:string[][]=[]

        for(let i=0;i<countRows;i++){
            const cells=await rows.nth(i).locator('td').allInnerTexts()
            tableData.push(cells)
            console.log(`Row ${i+1} : `+ cells)
        }

        let products=[]
        for(let j=0;j<tableData.length;j++){
            const stock=tableData[j][4]
            if(stock==='In Stock'){
                products.push(tableData[j][0])
            }
        }
        console.log('Products are in In Stock : '+products)
        console.log('Products Count : '+products.length)       

    })

        test('TC 5 : calculate the price of products',async({page})=>{
        const table=page.locator('table').first()
        const headers=table.locator('thead th')
        const rows=table.locator('tbody tr')

        await expect(headers).toHaveCount(5)
        await expect(rows).toHaveCount(4)

        const countRows=await rows.count()
        const tableData:string[][]=[]

        for(let i=0;i<countRows;i++){
            const cells=await rows.nth(i).locator('td').allInnerTexts()
            tableData.push(cells)
//            console.log(`Row ${i+1} : `+ cells)
        }

        let price=[]
        let totalPrice=0
        for(let j=0;j<tableData.length;j++){
            const priceOfProduct=tableData[j][2]

            price.push(tableData[j][2])
            const num=parseInt(priceOfProduct.replace('$', ""))
            totalPrice=totalPrice+num 
        }
        console.log('Price of all products: '+price)
        console.log('Total Price of all products : $'+totalPrice)
        
        try{
            await expect(totalPrice).toBe(1456)
            console.log('PASS : TC passed')
        }
        catch(error){
            console.log('FAIL : TC failed')
            throw error
        }
    })
})