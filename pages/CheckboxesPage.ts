import {Page, Locator} from '@playwright/test'

export class Checkbox {
    readonly page: Page
    readonly checkbox1: Locator
    readonly checkbox2: Locator

    constructor(page:Page){
        this.page = page
        this.checkbox1 = page.locator('input[type="checkbox"]').first()
        this.checkbox2 = page.locator('input[type="checkbox"]').last()
    }

    async goto(){
        await this.page.goto("https://the-internet.herokuapp.com/checkboxes")
    }

    async clickCheckBox1(){
        await this.checkbox1.click()
    }

    async clickCheckBox2(){
        await this.checkbox2.click()
    }
}