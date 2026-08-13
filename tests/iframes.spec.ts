import {test, expect} from '@playwright/test'
import {IFramePage} from '../pages/FrameLocator'

test('my first iframe', async ({page})=>{
    const iframepage = new IFramePage(page)
    await iframepage.goto()
    await expect(iframepage.editorBody).toContainText("Your content goes here")

})