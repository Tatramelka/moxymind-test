import { LoginPage } from "../PO/login_page";
import { HomePage } from "../PO/home_page";
import { ShoppingCartPage } from "../PO/cart_page";
import { CheckoutPage } from "../PO/checkout_page";
import { CheckoutPageOverview } from "../PO/checkout_page_overview";
import { CheckoutCompletePage } from "../PO/checkout_complete_page";

const loginPage = new LoginPage();
const homePage = new HomePage();
const cartPage = new ShoppingCartPage();
const checkoutPage = new CheckoutPage();
const checkoutOverviewPage = new CheckoutPageOverview();
const checkoutCompletePage = new CheckoutCompletePage();

const user = Cypress.env("sauce_demo_username");
const pass = Cypress.env("sauce_demo_password");
const firstName = Cypress.env("checkout_firstName");
const lastName = Cypress.env("checkout_lastName");
const postalCode = Cypress.env("checkout_postalCode");

describe("Sauce-demo", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.openUrl();
  });

  afterEach(() => {
    homePage.clickMenu().clickLogout();
  });

  it("End-to-End Checkout Flow", () => {
    cy.log("STEP 1: Login");
    loginPage.typeUsername(user).typePassword(pass).clickloginBtn();

    cy.log("STEP 2: Add item to cart");
    homePage
      .verifyHomePageIsVisible()
      .addItemToCart()
      .verifyItemAddedToCart()
      .openShoppingCart();

    cy.log("STEP 3: Verify item in cart and proceed to checkout");
    cartPage.verifyItemIsInCart().clickCheckoutBtn();

    cy.log("STEP 4: Fill checkout form");
    checkoutPage
      .typeFirstName(firstName)
      .typeLastName(lastName)
      .typePostalCode(postalCode)
      .clickContinueBtn();

    cy.log("STEP 5: Verify prices and finish order");
    checkoutOverviewPage
      .verifyItemPriceMatchesTotal()
      .verifyTotalCalculation()
      .clickFinish();

    cy.log("STEP 6: Verify order completion");
    checkoutCompletePage.verifyOrderCompletion().clickBackHomeBtn();
  });
});
