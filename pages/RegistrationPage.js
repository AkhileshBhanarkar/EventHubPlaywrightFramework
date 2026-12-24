class RegistrationPage {

    constructor(page) {
        this.page = page;
        this.inputEmail = page.getByRole('textbox', { name: 'Email' });
        this.inputPassword = page.locator('#register-password');
        this.inputConfirmPassword = page.getByPlaceholder('Repeat your password');
        this.buttonRegister = page.getByRole('button', { name: 'Create Account' });
        this.emailErrorMessage = page.getByText('Enter a valid email');
        this.passwordErrorMessage = page.getByText('Password does not meet the requirements below');
        this.confirmPasswordErrorMessage = page.getByText('Passwords do not match');
    }

    async fillRegistrationForm(email, password, confirmPassword) {
        await this.inputEmail.fill(email);
        await this.inputPassword.fill(password);
        await this.inputConfirmPassword.fill(confirmPassword);
        await this.buttonRegister.click();
    }   

}
module.exports = { RegistrationPage };