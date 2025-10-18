import { HomePage } from "./home_page";

export class CheckoutCompletePage {
  constructor() {
    this.completeHeader = ".complete-header";
    this.backHomeBtn = '[data-test="back-to-products"]';
  }

  verifyOrderCompletion() {
    cy.get(this.completeHeader).should("be.visible");
    return this;
  }
  clickBackHomeBtn() {
    cy.get(this.backHomeBtn).click();
    return new HomePage();
  }
}
