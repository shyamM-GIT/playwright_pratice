import { test, expect } from '@playwright/test';

const url='https://sdetqa.vercel.app/autoplay'


test.describe('Static Webtable',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(url)
        await expect(page.getByText('AutoPlay')).toBeVisible()
    })

    test('TC 1 : Dynamic table',async({page})=>{
        const table=page.locator('#taskTable')
        const rows=await table.locator('tbody tr').all()

        expect(rows.length).toBeGreaterThan(0)
        console.log(rows.length)
        
        let cpu=''
        for(let i=0;i<rows.length;i++){
            
            const cols=rows[i].locator('td').nth(0).innerText()
            if((await cols).includes('Chrome')){
                cpu=await rows[i].locator('td',{hasText:'%'}).innerText()
                console.log(cpu)
            }
        }
    })

    test('TC 2 : Fixefox memory',async({page})=>{
        const table=page.locator('#taskTable')
        const rows=await table.locator('tbody tr').all()

        expect(rows.length).toBeGreaterThan(0)
        console.log(rows.length)
        
        let memory=''
        for(let i=0;i<rows.length;i++){
            
            const cols=rows[i].locator('td').nth(0).innerText()
            if((await cols).includes('Firefox')){
                memory=await rows[i].locator('td',{hasText:/MB$/}).innerText()
                console.log(memory)
            }
        }
    })
})