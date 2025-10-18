import { CheckoutPageOverview } from "./checkout_page_overview.js";

export class CheckoutPage {
  constructor() {
    this.firstNameInput = '[data-test="firstName"]';
    this.lastNameInput = '[data-test="lastName"]';
    this.postalCodeInput = '[data-test="postalCode"]';
    this.continueBtn = '[data-test="continue"]';
    this.finishBtn = '[data-test="finish"]';
    this.checkoutCompleteHeader = ".complete-header";
  }

  typeFirstName(firstName) {
    cy.get(this.firstNameInput).type(firstName);
    return this;
  }
  typeLastName(lastName) {
    cy.get(this.lastNameInput).type(lastName);
    return this;
  }
  typePostalCode(postalCode) {
    cy.get(this.postalCodeInput).type(postalCode);
    return this;
  }
  clickContinueBtn() {
    cy.get(this.continueBtn).click();
    return new CheckoutPageOverview();
  }
}
