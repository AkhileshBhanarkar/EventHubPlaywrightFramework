class HomePage {

    constructor(page){ 
        this.page= page;
        this.userEmailDisplay = page.getByTestId('user-email-display');

    }


}
module.exports = { HomePage };