import {Page, Locator} from '@playwright/test'

export class DropdownPage {
    readonly page: Page
    readonly dropdown: Locator


    constructor(page:Page){
        this.page = page
        this.dropdown = page.getByRole("combobox")
    }

    async goto(){
        await this.page.goto("https://the-internet.herokuapp.com/dropdown")
    }

    async selectOption(optiontext:string){
        await this.dropdown.selectOption(optiontext)
    }

}