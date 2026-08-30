import {test as base} from '@playwright/test'
import {DynamicLoadingPage} from '../pages/DynamicLoadingPage'

export const test = base.extend<{dynamicPage:any}>({
    dynamicPage: async ({page}, use) => {
        const dynamicLoadingPage = new DynamicLoadingPage(page)
        await dynamicLoadingPage.goto()
        await use(dynamicLoadingPage)
    }
})