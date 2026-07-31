import {test, expect} from '@playwright/test'
import {z} from 'zod'

const PostSchema = z.object ({
    userId: z.number(), 
    id: z.number(), 
    title: z.string(),
    body: z.string()
})

test('validating a new api', async ({playwright}) => {
    const apiContext = await playwright.request.newContext({
        baseURL: "https://jsonplaceholder.typicode.com"
})

    const response = await apiContext.get("/posts/1")
    await expect(response.ok()).toBeTruthy()
    const body = await response.json()
    expect(() => PostSchema.parse(body)).not.toThrow()
})