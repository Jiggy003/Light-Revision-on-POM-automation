import {test, expect} from '@playwright/test'
import PomManager from '../pages/PomManager.js';

let pm;

test.describe("Login Tests", () => {
    test.beforeEach(async ({page}) =>{
        pm = new PomManager(page)
    })

    test.afterEach(async ({page})=> {
        await page.close()
    })


    test("Login with valid credentials", async () => {
        await pm.loginPage.navigate()
        await pm.loginPage.login('tomsmith', 'SuperSecretPassword!')
        // await pm.securePage.assertLoggedInMessage('You logged into a secure area!')

        const message = await pm.securePage.getMessage()
        expect(message).toContain('You logged into a secure area!')
    })

    test("Login with invalid credentials", async() => {
        await pm.loginPage.navigate()
        await pm.loginPage.login('invalidUser', 'SuperSecretPassword!')
        //await pm.loginPage.assertErrorMessage('Your username is invalid!')

        const message = await pm.loginPage.getErrorMessage()
        expect(message).toContain('Your username is invalid!')
    })
    
})

test.describe("Checkbox validation", () => {
    test.beforeEach(async ({page}) =>{
        pm = new PomManager(page)
    })

    test.afterEach(async ({page})=> {
        await page.close()
    })

    test("Check and uncheck checkboxes", async () => {
        await pm.checkBoxesPage.navigate()
        await pm.checkBoxesPage.checkCheckbox(1)
        await pm.checkBoxesPage.assertCheckbox(1, true)

        await pm.checkBoxesPage.navigate()
        await pm.checkBoxesPage.checkCheckbox(2)
        await pm.checkBoxesPage.assertCheckbox(2, false)
    })

})