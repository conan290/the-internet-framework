import{test} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'

test('hacer login y guardar sesion', async ({page}) => {
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login('tomsmith', 'SuperSecretPassword!')

    await page.context().storageState({path: 'auth.json'})
})