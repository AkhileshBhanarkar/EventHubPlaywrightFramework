class LoginPage{

constructor(page){
    this.page = page;
    this.inputEmail = page.getByRole('textbox', { name: 'Email' });
    this.inputPassword = page.getByRole('textbox', { name: 'Password' });
    this.buttonSignIn = page.getByRole('button', { name: 'Sign In' });
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.swaggerDocumentationLink = page.getByRole('link', { name: 'API Documentation (Swagger)' });
    this.errorMessage = page.getByText('Invalid email or password');
}



async inputLoginCredentials(email, password){
    await this.inputEmail.fill(email);
    await this.inputPassword.fill(password);
    await this.buttonSignIn.click();
}

async clickOnRegisterLink(){
    await this.registerLink.click();
}

async clickOnSwaggerDocumentationLink(){
    await this.swaggerDocumentationLink.click();   
}

}
module.exports = {LoginPage};