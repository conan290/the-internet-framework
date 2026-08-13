import {z} from 'zod'
import {test, expect} from '@playwright/test'

const apiSchema = z.object({
    id: z.number(),
    price: z.number(),
    title: z.string(),
})

test('practicing api testing', async ({playwright}) => {
    const apiContext = await playwright.request.newContext({
        baseURL: 'https://dummyjson.com',
    })
    const response = await apiContext.get('/products/1')
    await expect(response.ok()).toBeTruthy()
    const body = await response.json()
    expect(() => apiSchema.parse(body)).not.toThrow()
})

test('again with dropdowns', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown')
    await page.getByRole('combobox', {name: ''}).selectOption('Option 2')
    await expect(page.getByRole('combobox', {name: ''})).toHaveValue('2')
})

test('testing blockers', async ({page}) => {
    await page.route('**analytics**', async (route) => {
        await route.abort()
    })

    await page.goto('https://mi-tienda.com/products')
})

test('probando los screenshots', async ({page}) => {
    await page.goto('https://www.google.com')
    await expect(page).toHaveScreenshot()
})

test('probando fetch', async ({page}) => {
    await page.route('**/todos/1', async (route) =>{
        const response = await route.fetch()
        const body = await response.json()
        body.status = '200'
        await route.fulfill({
            response,
            body: JSON.stringify(body)
        })
    })
})

