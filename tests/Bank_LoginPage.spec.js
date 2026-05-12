import { test, expect } from "@playwright/test"
import LoginPage from "../pageObject/LoginBank";
let Login;
test.describe("LoginPage Grouping", async () => {
    test.beforeEach(async ({ page }) => {
         Login = new LoginPage(page);
        await  Login.NavigationURL()
    })

    test("Successfull Login with Admin Credential", async ({ page }) => {
        await Login.LoginBoardSuccess("admin", "admin123")
        await Login.SuccessValidate()
    })

    test("Failed login shows error alert for invalid credentials", async ({ page }) => {
        await Login.LoginBoardFailure("asdmin", "agdghvghvh");
        await Login.FailureValiDate()
    })

})
