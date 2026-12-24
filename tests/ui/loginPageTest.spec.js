import {test,expect} from '@playwright/test';
import { users } from '../../test-data/testData';
import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { env } from '../../utils/env';
import { isContext } from 'vm';

// test.beforeEach(async ({ page }) => {
//     await page.goto(env.uiBaseUrl);
// });

test('@UI Valid Login Test', async ({page}) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const email = users.validUserLoginCreds.username;
    const password = users.validUserLoginCreds.password;
    await expect (page.locator('h1')).toHaveText('Sign in to EventHub');

    await loginPage.inputLoginCredentials(email, password);
    await expect (homePage.userEmailDisplay).toHaveText(email);

});

test('@UI Invalid Login Test', async ({page}) => {
    const loginPage = new LoginPage(page);
    const email = users.invalidUserCreds.username;
    const password = users.invalidUserCreds.password;
    await expect (page.locator('h1')).toHaveText('Sign in to EventHub');

    await loginPage.inputLoginCredentials(email, password);
    await expect (loginPage.errorMessage).toBeVisible();

});

test('@UI Check Swagger Documentation Link', async ({page}) => {
    const loginPage = new LoginPage(page);
    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        loginPage.clickOnSwaggerDocumentationLink()
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL('https://api.eventhub.rahulshettyacademy.com/api/docs/');   
});
