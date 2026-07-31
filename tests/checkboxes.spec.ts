import {test, expect} from '@playwright/test'
import {Checkbox} from '../pages/CheckboxesPage'

test('checking checkboxes', async ({page}) => {
    const checkbox = new Checkbox(page)
    await checkbox.goto()
    await checkbox.clickCheckBox1()
    await expect(page.locator('input[type="checkbox"]').first()).toBeChecked()
})