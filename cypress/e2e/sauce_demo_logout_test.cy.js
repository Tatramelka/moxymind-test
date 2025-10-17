import { HomePageSaucedemo } from "../../page-objects/sauce-demo/home_page";
import { LoginPageSauceDemo } from "../../page-objects/sauce-demo/login_page";

it("Sauce-decom Login and logout test", () => {
  new LoginPageSauceDemo()
    .openUrl()
    .typeUsername("standard_user")
    .typePassword("secret_sauce")
    .clickLoginButton()
    .clickMenu()
    .clickLogout();
});
