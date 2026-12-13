import { test, expect } from '@playwright/test';



test.skip('locators',async({page})=>{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app')
    await expect(page.getByRole('link',{name:'Projects'})).toBeVisible()
    await expect(page.getByRole('heading',{name:'Welcome to the Dashboard'})).toBeVisible()
    await expect(page.getByRole('radio',{name:' Free Plan'})).toBeEnabled()
    await expect(page.getByRole('button',{name:'Sign In'})).toBeVisible()

    //getbylabel
    await expect(page.getByLabel(' Enable notifications')).toBeChecked()

    //text
    await expect(page.getByText('Text-based Locators')).toHaveText('Text-based Locators')

    //test id
    await expect(page.getByTestId('add-to-cart-starter')).toBeVisible()

    await expect(page.getByTestId('search-button')).toBeVisible()


})


test('Not having out stock', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const items=await page.locator('.card').nth(1)
    .getByRole('listitem')
    .filter({hasNotText:'Out of stock'})

    await expect(items).toHaveCount(3)
})

test('filter locators having In Stock', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const items=await page
    .getByRole('listitem')
    .filter({hasText:'In stock'})

    await expect(items).toHaveCount(3)
})

test('test id', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const fruitList=await page.getByTestId('apple')

    await expect(fruitList).toContainText('apple')
})

test('data test id', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const [fruitList]=await Promise.all([ 
        page.locator('[data-testid]').nth(0).innerText()

    ])
   // await expect(fruitList).toHaveCount(5)
    console.log(fruitList)
    await expect(fruitList)

})

test('Chaining filters', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const hello= await page.getByRole('listitem')
    .filter({hasText:'👤 Mary'})
    .getByRole('button',{name:'Say hello'})

    await expect(hello).toBeVisible()

})

test('Extra  filter combo', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const details= await page.getByRole('listitem')
    .filter({hasText:'📘 Task A'})
    .filter({hasText:'done'})
    .getByRole('button',{name:'details'})

    const detailsCount= await page.getByRole('listitem')
    .filter({hasText:'done'})
    .getByRole('button',{name:'details'})

    console.log(await detailsCount.count())
    await expect(details).toBeVisible()

})

test('Extra  filter', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app/filters_practice')

    const details= await page.getByRole('listitem')
    .filter({hasText:'📘 Task A'})
    .filter({hasText:'done'})
    .getByRole('button',{name:'details'})

    const detailsCount= await page.getByRole('listitem')
    .filter({hasText:'done'})
    .getByRole('button',{name:'details'})

    console.log(await detailsCount.count())
    await expect(details).toBeVisible()

})

