import { LoginPage } from "./login_page.js";
import { CheckoutPage } from "./checkout_page.js";

export class ShoppingCartPage {
  constructor() {
    this.removeButton = "#remove-sauce-labs-bolt-t-shirt";
    this.cartItem = ".cart_item";
    this.burgerMenuBtn = "#react-burger-menu-btn";
    this.logoutBtn = "#logout_sidebar_link";
    this.checkoutBtn = '[data-test="checkout"]';
  }

  verifyItemIsInCart() {
    cy.get(this.cartItem).should("have.length", 1);
    return this;
  }

  removeFromCart() {
    cy.get(this.removeButton).click();
    return this;
  }

  verifyCartIsEmpty() {
    cy.get(this.cartItem).should("not.exist");
    return this;
  }

  clickBurgerMenuBtn() {
    cy.get(this.burgerMenuBtn).click();
    return this;
  }

  clickLogoutBtn() {
    cy.get(this.logoutBtn).click();
    return new LoginPage();
  }

  clickCheckoutBtn() {
    cy.get(this.checkoutBtn).click();
    return new CheckoutPage();
  }
}
