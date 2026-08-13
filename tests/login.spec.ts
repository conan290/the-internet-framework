import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'

test ('verifying login page @smoke', async ({page}) => {
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("tomsmith", "SuperSecretPassword!")
    await expect(page).toHaveURL(/secure/)

})

test ('verifying username error message @smoke', async ({page}) => {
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


test('verifying if StorageState worked', async ({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/secure')
    await expect(page).toHaveURL(/secure/)
})


test.describe('first logins', () =>{
    test.beforeEach(async ({page}) =>{
        await page.goto("https://the-internet.herokuapp.com/login")
    })

    test('test de login exitoso', async ({page}) => {
        const loginpage = new LoginPage(page)
        await loginpage.login("tomsmith", "SuperSecretPassword!")
        await expect(page.getByRole('heading', {name:"Secure Area"})).toBeVisible()
    })

    test('login fallido', async ({page}) =>{
        const loginpage = new LoginPage(page)
        await loginpage.login("conan", "whatever")
        await expect(page.getByText("Your username is invalid!")).toBeVisible()
    })
})

test('login con variables de entorno', async ({page}) => {
    await page.goto('/login') // usa baseURL del config automáticamente
    await page.getByRole('textbox', {name: 'Username'}).fill(process.env.USERNAME!)
    await page.getByRole('textbox', {name: 'Password'}).fill(process.env.PASSWORD!)
    await page.getByRole('button', {name: 'Login'}).click()
    await expect(page).toHaveURL(/secure/)
})