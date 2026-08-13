# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> login con variables de entorno
- Location: tests/login.spec.ts:51:5

# Error details

```
Error: page.goto: Protocol error (Playwright.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/login", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import {LoginPage} from '../pages/LoginPage'
  3  | 
  4  | test ('verifying login page @smoke', async ({page}) => {
  5  |     const loginpage = new LoginPage(page)
  6  |     await loginpage.goto()
  7  |     await loginpage.login("tomsmith", "SuperSecretPassword!")
  8  |     await expect(page).toHaveURL(/secure/)
  9  | 
  10 | })
  11 | 
  12 | test ('verifying username error message @smoke', async ({page}) => {
  13 |     const loginpage = new LoginPage(page)
  14 |     await loginpage.goto()
  15 |     await loginpage.login("conan", "whatever")
  16 |     await expect(page.getByText("Your username is invalid!")).toBeVisible()
  17 | })
  18 | 
  19 | test ('verifying password error message', async ({page}) => {
  20 |     const loginpage = new LoginPage(page)
  21 |     await loginpage.goto()
  22 |     await loginpage.login("tomsmith", "whatever")
  23 |     await expect(page.getByText("Your password is invalid!")).toBeVisible()
  24 | })
  25 | 
  26 | 
  27 | test('verifying if StorageState worked', async ({page}) =>{
  28 |     await page.goto('https://the-internet.herokuapp.com/secure')
  29 |     await expect(page).toHaveURL(/secure/)
  30 | })
  31 | 
  32 | 
  33 | test.describe('first logins', () =>{
  34 |     test.beforeEach(async ({page}) =>{
  35 |         await page.goto("https://the-internet.herokuapp.com/login")
  36 |     })
  37 | 
  38 |     test('test de login exitoso', async ({page}) => {
  39 |         const loginpage = new LoginPage(page)
  40 |         await loginpage.login("tomsmith", "SuperSecretPassword!")
  41 |         await expect(page.getByRole('heading', {name:"Secure Area"})).toBeVisible()
  42 |     })
  43 | 
  44 |     test('login fallido', async ({page}) =>{
  45 |         const loginpage = new LoginPage(page)
  46 |         await loginpage.login("conan", "whatever")
  47 |         await expect(page.getByText("Your username is invalid!")).toBeVisible()
  48 |     })
  49 | })
  50 | 
  51 | test('login con variables de entorno', async ({page}) => {
> 52 |     await page.goto('/login') // usa baseURL del config automáticamente
     |                ^ Error: page.goto: Protocol error (Playwright.navigate): Cannot navigate to invalid URL
  53 |     await page.getByRole('textbox', {name: 'Username'}).fill(process.env.USERNAME!)
  54 |     await page.getByRole('textbox', {name: 'Password'}).fill(process.env.PASSWORD!)
  55 |     await page.getByRole('button', {name: 'Login'}).click()
  56 |     await expect(page).toHaveURL(/secure/)
  57 | })
```