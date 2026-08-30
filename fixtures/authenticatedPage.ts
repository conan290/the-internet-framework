import {test as base} from '@playwright/test'
import {Page} from '@playwright/test'

export const test = base.extend<{authenticatedPage: Page}>({
    authenticatedPage: async ({browser}, use ) => {
        const context = await browser.newContext({storageState: 'auth.json'})
        const page = await context.newPage()
        await use(page)
    }
})

