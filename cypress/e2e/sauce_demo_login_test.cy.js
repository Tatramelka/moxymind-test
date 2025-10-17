import { HomePageSaucedemo } from "../../page-objects/sauce-demo/home_page";
import { LoginPageSauceDemo } from "../../page-objects/sauce-demo/login_page";

describe("Sauce-demo Login tests", () => {
  it("Login Test", () => {
    new LoginPageSauceDemo()
      .openUrl()
      .typeUsername("standard_user")
      .typePassword("secret_sauce")
      .clickLoginButton();
  });
});
