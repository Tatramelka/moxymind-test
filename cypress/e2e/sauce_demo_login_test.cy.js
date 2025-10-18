import { LoginPage } from "../PO/login_page";
import { HomePage } from "../PO/home_page";

const loginPage = new LoginPage();
const homePage = new HomePage();

describe("Sauce-demo Valid User Login test", () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    loginPage.openUrl();
  });

  afterEach(() => {
    homePage.clickMenu().clickLogout();
  });

  it("Standard User Login Test", () => {
    new LoginPage()
      .openUrl()
      .typeUsername("standard_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible();
  });
});

describe("Sauce-demo Invalid Users Login test", () => {
  beforeEach(() => {
    loginPage.openUrl();
  });

  afterEach(() => {
    cy.url().then((url) => {
      if (url.includes("/inventory.html")) {
        homePage.clickMenu().clickLogout();
      }
    });
  });

  it("Locked out user Login Test", () => {
    new LoginPage()
      .openUrl()
      .typeUsername("locked_out_user")
      .typePassword("secret_sauce")
      .clickloginBtn(true)
      .verifyLockedOutError();
  });

  it("Problem user Login Test", () => {
    new LoginPage()
      .openUrl()
      .typeUsername("problem_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .verifyCorruptedImage();
  });

  it("Performance glitch user Login Test", () => {
    let startTime = Date.now();

    new LoginPage()
      .openUrl()
      .typeUsername("performance_glitch_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .verifyPerformanceDelay(2000);
  });

  it("Error user Login Test", () => {
    new LoginPage()
      .openUrl()
      .typeUsername("error_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .verifyItemNotAddedToCart();
  });

  it("Visual user Login Test", () => {
    new LoginPage()
      .openUrl()
      .typeUsername("visual_user")
      .typePassword("secret_sauce")
      .clickloginBtn()
      .verifyHomePageIsVisible()
      .verifyCorruptedImage()
      .verifyItemNotAddedToCart();
  });
});
