import {test as base} from '@playwright/test'
import {Checkbox} from '../pages/CheckboxesPage'

const test = base.extend <{ checkboxesPage: Checkbox }>({
    checkboxesPage : async ({page}, use) => {
        const checkbox = new Checkbox(page)
        await checkbox.goto()
        await use(checkbox)
    }
})

export {test}