import { HomePageSaucedemo } from "./home_page";

export class LoginPageSauceDemo {
  constructor() {
    this.saucedemoUrl = "https://www.saucedemo.com/";
    this.usernameInput = "#user-name";
    this.passwordInput = "#password";
    this.loginBtn = "#login-button";
    this.errorMessage = '[data-test="error"]';
  }

  openUrl() {
    cy.visit(this.saucedemoUrl);
    return this;
  }

  typeUsername(username) {
    cy.get(this.usernameInput).type(username);
    return this;
  }

  typePassword(password) {
    cy.get(this.passwordInput).type(password);
    return this;
  }

  clickloginBtn(expectError = false) {
    cy.get(this.loginBtn).click();
    if (expectError) {
      return this;
    } else {
      return new HomePageSaucedemo();
    }
  }

  verifyLockedOutError() {
    cy.get(this.errorMessage)
      .should("be.visible")
      .and("contain", "Epic sadface: Sorry, this user has been locked out.");
    return this;
  }
}
