import { LoginPageSauceDemo } from "../PO/login_page";
import { HomePageSaucedemo } from "../PO/home_page";
import { ShoppingCartPage } from "../PO/cart_page";

const loginPage = new LoginPageSauceDemo();
const homePage = new HomePageSaucedemo();
const cartPage = new ShoppingCartPage();

describe("Sauce-demo Add and Remove Item Test", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.openUrl();
  });

  it("should add and then remove item from the cart", () => {
    // Login
    loginPage
      .typeUsername("standard_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .addItemToCart()
      .verifyItemAddedToCart()
      .openShoppingCart();

    // Odstránenie z košíka
    cartPage.verifyItemIsInCart().removeFromCart().verifyCartIsEmpty();
  });

  afterEach(() => {
    homePage.clickMenu().clickLogout();
  });
});
