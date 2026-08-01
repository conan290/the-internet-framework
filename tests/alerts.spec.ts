import {test, expect} from '@playwright/test'
import {AlertsPage} from '../pages/AlertsPage'

test('testing alerts', async ({page}) => {
    const alertspage = new AlertsPage(page)
    await alertspage.goto()
    await alertspage.clickAlertButton()
    await expect(page.getByText("You successfully clicked an alert")).toBeVisible()
})

test('testing confirmations accept', async ({page}) => {
    const alertspage = new AlertsPage(page)
    await alertspage.goto()
    await alertspage.clickConfirmButtonAccept()
    await expect(page.getByText("You clicked: Ok")).toBeVisible()
})

test('testing confirmations dismiss', async ({page}) => {
    const alertspage = new AlertsPage(page)
    await alertspage.goto()
    await alertspage.clickConfirmButtonDismiss()
    await expect(page.getByText("You clicked: Cancel")).toBeVisible()

})

test ('clicking prompt button', async ({page}) => {
    const alertspage = new AlertsPage(page)
    await alertspage.goto()
    await alertspage.clickPromptButton("Hola Mundo")
    await expect(page.getByText("You entered: Hola Mundo")).toBeVisible()
})