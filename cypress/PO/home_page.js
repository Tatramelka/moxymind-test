import { ShoppingCartPage } from "./cart_page";
import { LoginPageSauceDemo } from "./login_page";

export class HomePageSaucedemo {
  constructor() {
    this.menuBtn = "#react-burger-menu-btn";
    this.logoutBtn = "#logout_sidebar_link";
    this.addToCartBoltTshirtButton =
      '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]';
    this.shoppingCart = "#shopping_cart_container";
    this.corruptedImage = 'img[src*="sl-404"]';
    this.incorrectBackpackPrice = '[data-test="inventory-item-price"]';
    this.addToCartBtn = '[data-test="remove-sauce-labs-bolt-t-shirt"]';
  }

  clickMenu() {
    cy.get(this.menuBtn).click();
    return this;
  }

  clickLogout() {
    cy.get(this.logoutBtn);
    return new LoginPageSauceDemo();
  }

  openShoppingCart() {
    cy.get(this.shoppingCart).click();
    return new ShoppingCartPage();
  }
  verifyHomePageIsVisible() {
    cy.url().should("include", "/inventory.html");
    cy.get(".inventory_list").should("be.visible");
    return this;
  }

  verifyPerformanceDelay(threshold = 2000) {
    const startTime = Date.now();

    cy.then(() => {
      const duration = Date.now() - startTime;
      expect(duration).to.be.greaterThan(threshold);
    });
    return this;
  }

  verifyItemNotAddedToCart() {
    cy.get(this.addToCartBoltTshirtButton).should("have.text", "Add to cart");
    return this;
  }

  verifyCorruptedImage() {
    cy.get(this.corruptedImage).should("exist");
    return this;
  }

  addItemToCart() {
    cy.get(this.addToCartBoltTshirtButton).click();
    return this;
  }

  verifyItemAddedToCart() {
    cy.get(this.addToCartBtn).should("have.text", "Remove");
    return this;
  }
}
