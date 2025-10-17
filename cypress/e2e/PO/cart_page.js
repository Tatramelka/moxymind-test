export class ShoppingCartPage {
  constructor() {
    this.removeButton = "#remove-sauce-labs-backpack";
  }

  removeFromCart() {
    cy.get(this.removeButton).click();
    return this;
  }
}
