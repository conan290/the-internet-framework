import {Page, Locator, FrameLocator} from '@playwright/test'

export class IFramePage{
    readonly page: Page
    readonly frame: FrameLocator
    readonly editorBody: Locator

    constructor(page: Page){
        this.page = page
        this.frame = page.frameLocator('#mce_0_ifr')
        this.editorBody = this.frame.locator('#tinymce')
    }

    async goto(){
        await this.page.goto('https://the-internet.herokuapp.com/iframe')
    }
    
    async typeText(text: string){
        await this.editorBody.fill(text)
    }
}