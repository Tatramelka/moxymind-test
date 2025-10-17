import { HomePageSaucedemo } from "./home_page";

export class LoginPageSauceDemo {
  constructor() {
    this.saucedemoUrl = "https://www.saucedemo.com/";
    this.usernameInput = "#user-name";
    this.passwordInput = "#password";
    this.loginButton = "#login-button";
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

  clickLoginButton() {
    cy.get(this.loginButton).click();
    return new HomePageSaucedemo();
  }
}
