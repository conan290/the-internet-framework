import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'

test ('verifying loging page', async ({page}) => {
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("tomsmith", "SuperSecretPassword!")
    await expect(page).toHaveURL(/secure/)

})

test ('verifying username error message', async ({page}) => {
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("conan", "whatever")
    await expect(page.getByText("Your username is invalid!")).toBeVisible()
})

test ('verifying password error message', async ({page}) => {
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("tomsmith", "whatever")
    await expect(page.getByText("Your password is invalid!")).toBeVisible()
})

