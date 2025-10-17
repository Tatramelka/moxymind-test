import { ShoppingCartPage } from "../../page-objects/sauce-demo/cart_page";
import { LoginPageSauceDemo } from "../../page-objects/sauce-demo/login_page";

describe("Cart Tests", () => {
  it("Add and remove item from a cart test", () => {
    new LoginPageSauceDemo()
      .openUrl()
      .typeUsername("standard_user")
      .typePassword("secret_sauce")
      .clickLoginButton()
      .addToCart();

    new ShoppingCartPage().removeFromCart();
  });
});
