import { LoginPage } from "../PO/login_page";
import { ShoppingCartPage } from "../PO/cart_page";

const loginPage = new LoginPage();
const cartPage = new ShoppingCartPage();

describe("Sauce-demo Add and Remove Item Test", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.openUrl();
  });

  it("should add and then remove item from the cart", () => {
    loginPage
      .typeUsername("standard_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .addItemToCart()
      .verifyItemAddedToCart()
      .openShoppingCart();

    cartPage
      .verifyItemIsInCart()
      .removeFromCart()
      .verifyCartIsEmpty()
      .clickBurgerMenuBtn()
      .clickLogoutBtn();
  });
});
