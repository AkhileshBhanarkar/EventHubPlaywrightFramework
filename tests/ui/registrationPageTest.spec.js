import {test, expect} from '@playwright/test';
import { users } from '../../test-data/testData';
import { RegistrationPage } from '../../pages/RegistrationPage';
import { HomePage } from '../../pages/HomePage';
import { env } from '../../utils/env';
import { isContext } from 'vm';

test.beforeEach(async ({ page }) => {
    // await page.goto(env.uiBaseUrl + '/register');
    await page.goto('/register');
});

test('@UI Valid Registration Test', async ({page}) => {
    const registrationPage = new RegistrationPage(page);
    const homePage = new HomePage(page);
    const email = users.validUserRegistrationCreds.username;
    const password = users.validUserRegistrationCreds.password;
    const confirmPassword = users.validUserRegistrationCreds.confirmPassword;
    await registrationPage.fillRegistrationForm(email, password, confirmPassword);
    await expect (homePage.userEmailDisplay).toHaveText(email);

});


test('@UI Invalid Email Registration Test', async ({page}) => {
    const registrationPage = new RegistrationPage(page);
    const homePage = new HomePage(page);
    const email = users.invalidEmailRegistrationCreds.username;
    const password = users.invalidEmailRegistrationCreds.password;
    const confirmPassword = users.invalidEmailRegistrationCreds.confirmPassword;
    await registrationPage.fillRegistrationForm(email, password, confirmPassword);
    await expect (registrationPage.emailErrorMessage).toBeVisible();

});

test('@UI Invalid Password Registration Test', async ({page}) => {
    const registrationPage = new RegistrationPage(page);
    const homePage = new HomePage(page);
    const email = users.invalidPasswordRegistrationCreds.username;
    const password = users.invalidPasswordRegistrationCreds.password;
    const confirmPassword = users.invalidPasswordRegistrationCreds.confirmPassword;
    await registrationPage.fillRegistrationForm(email, password, confirmPassword);
    await expect (registrationPage.passwordErrorMessage).toBeVisible();

});

test('@UI Invalid Confirm Password Registration Test', async ({page}) => {
    const registrationPage = new RegistrationPage(page);
    const homePage = new HomePage(page);
    const email = users.invalidConfirmPasswordRegistrationCreds.username;
    const password = users.invalidConfirmPasswordRegistrationCreds.password;
    const confirmPassword = users.invalidConfirmPasswordRegistrationCreds.confirmPassword;
    await registrationPage.fillRegistrationForm(email, password, confirmPassword);
    await expect (registrationPage.confirmPasswordErrorMessage).toBeVisible();

});
