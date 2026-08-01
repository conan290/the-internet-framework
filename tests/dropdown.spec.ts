import {test, expect} from '@playwright/test'
import {DropdownPage} from '../pages/DropdownPage'

test('practicing with dropdowns', async ({page}) =>{
    const dropdownpage = new DropdownPage(page)
    await dropdownpage.goto()
    await dropdownpage.selectOption("Option 2")
    await expect(dropdownpage.dropdown).toHaveValue("2")
})