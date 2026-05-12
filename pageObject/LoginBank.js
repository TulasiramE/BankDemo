import{expect} from "@playwright/test"
class LoginPage{
    constructor(page){
          this.page= page;
          this.Bank_username = page.locator('//input[@id="username"]')
          this.Bank_password= page.locator('//input[@id="password"]')
          this.LoginButton = page.locator('//button[@id="login-btn"]')
          this.WrongUsername = page.locator('//input[@id="username"]')
          this.wrongPassword = page.locator('//input[@id="password"]')
          this.errorMsg = page.locator('//div[@id="alert-message"]')
          this.usernameRequired=page.locator('//p[@id="username-error"]')
          this.passwordRRequired =page.locator('//p[@id="password-error"]')
    }

    async NavigationURL(){
        await this.page.goto('https://www.qaplayground.com/bank')
    }
    async LoginBoardSuccess(username,password){
        await this.Bank_username.fill(username);
        await this.Bank_password.fill(password);
        await this.LoginButton.click()
    }
    async SuccessValidate(){
        await expect(this.page).toHaveURL('https://www.qaplayground.com/bank/dashboard')
    }
    async LoginBoardFailure(username,password){
         await this.WrongUsername.fill(username)
         await this.wrongPassword.fill(password)
         await this.LoginButton.click()
    }
    async FailureValiDate(){
        await expect(this.errorMsg).toContainText('Invalid username or password. Please try again.')
    }
    
}

export default LoginPage;