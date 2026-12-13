import { test, expect, Page } from '@playwright/test';


test('window handling', async ({ page,context }) => {
    const url='https://sdetqa.vercel.app/autoplay'
    await page.goto(url)

    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button',{name:'New Tab'}).first().click()
    ])

    await newPage.waitForLoadState()
    await expect(newPage).toHaveURL('https://playwright.dev/')

    await newPage.close()
    await page.pause()

})

test.only('Browser Handling', async ({ page,context,browser }) => {
    const url='https://sdetqa.vercel.app/autoplay'
    await page.goto(url)

    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('button',{name:'New Window'}).first().click()
    ])

    await newPage.waitForLoadState()
    await expect(newPage).toHaveURL('https://playwright.dev/')

    await newPage.close()
//    await page.pause()

})

