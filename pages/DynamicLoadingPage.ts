import {Page, Locator, expect} from '@playwright/test'

export class DynamicLoadingPage{
    readonly page: Page
    readonly button: Locator
    readonly hiddenMessage : Locator

    constructor(page: Page){
        this.page = page
        this.button = page.getByRole('button', {name: 'Start'})
        this.hiddenMessage = page.getByRole('heading', {name: 'Hello World!'})
        }

    async goto(){
        await this.page.goto('https://the-internet.herokuapp.com/dynamic_loading/1')
    }

    async clickButton(){
        await this.button.click()
        await expect(this.hiddenMessage).t
    }
}