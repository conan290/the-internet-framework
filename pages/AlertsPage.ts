import {Page, Locator} from '@playwright/test'

export class AlertsPage{
    readonly page: Page
    readonly JsAlertButton: Locator
    readonly JsConfirmButton: Locator
    readonly JsPromptButton: Locator

    constructor(page:Page){
        this.page = page
        this.JsAlertButton = page.getByRole("button", {name: "Click for JS Alert"})
        this.JsConfirmButton = page.getByRole("button", {name: "Click for JS Confirm"})
        this.JsPromptButton = page.getByRole("button", {name: "Click for JS Prompt"})
    }

    async goto(){
        await this.page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    }

    async clickAlertButton(){
        this.page.on('dialog', async (dialog) => {
            await dialog.accept()
        })
        await this.JsAlertButton.click()
    }
    
    async clickConfirmButtonAccept(){
        this.page.on('dialog', async (dialog) => {
            await dialog.accept()
        })
        await this.JsConfirmButton.click()
    }

    async clickConfirmButtonDismiss(){
        this.page.on('dialog', async (dialog) => {
            await dialog.dismiss()
        })
        await this.JsConfirmButton.click()
    }

    async clickPromptButton(promtText: string){
        this.page.on('dialog', async (dialog) => {
            await dialog.accept(promtText)
        })
        await this.JsPromptButton.click()
    }

}