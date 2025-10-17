import { ShoppingCartPage } from "./cart_page";
import { LoginPageSauceDemo } from "./login_page";

export class HomePageSaucedemo {
  constructor() {
    this.menuButton = "#react-burger-menu-btn";
    this.logoutButton = "#logout_sidebar_link";
    this.addToCartButton = "#add-to-cart-sauce-labs-backpack";
    this.shoppingCart = "#shopping_cart_container";
  }

  clickMenu() {
    cy.get(this.menuButton).click();
    return this;
  }

  clickLogout() {
    cy.get(this.logoutButton);
    return new LoginPageSauceDemo();
  }

  addToCart() {
    cy.get(this.addToCartButton).click();
    return this;
  }

  openShoppingCart() {
    cy.get(this.shoppingCart).click();
    return new ShoppingCartPage();
  }
}
