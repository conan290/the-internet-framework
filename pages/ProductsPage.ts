import {Page, Locator} from '@playwright/test'

export class ProductsPage{
    readonly page: Page
    

    constructor(page: Page){
        this.page = page
    }

    async mockProducts(){
        await this.page.route('**/api/products', async (route) =>{
            await route.fulfill({
                status: 200,
                body: JSON.stringify({
                    name: 'tortilla'
                })
            })
        })
    }

    async waitForProducts(){
        const responsePromise = this.page.waitForResponse('**/api/products')
        const response = await responsePromise
    }
}