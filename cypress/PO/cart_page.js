export class ShoppingCartPage {
  constructor() {
    this.removeButton = "#remove-sauce-labs-bolt-t-shirt";
    this.cartItem = ".cart_item";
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
}
