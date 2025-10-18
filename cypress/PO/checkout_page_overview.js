import { CheckoutCompletePage } from "./checkout_complete_page.js";

export class CheckoutPageOverview {
  constructor() {
    this.inventoryItemPrice = ".inventory_item_price";
    this.itemTotal = ".summary_subtotal_label";
    this.tax = ".summary_tax_label";
    this.total = ".summary_total_label";
    this.finishBtn = '[data-test="finish"]';
  }

  verifyItemPriceMatchesTotal() {
    cy.get(this.inventoryItemPrice)
      .invoke("text")
      .then((priceText) => {
        cy.get(this.itemTotal)
          .invoke("text")
          .then((totalText) => {
            expect(totalText).to.include(priceText);
          });
      });
    return this;
  }

  verifyTotalCalculation() {
    cy.get(this.itemTotal)
      .invoke("text")
      .then((itemTotalText) => {
        const itemTotal = parseFloat(
          itemTotalText.replace("Item total: $", "").trim()
        );

        cy.get(this.tax)
          .invoke("text")
          .then((taxText) => {
            const tax = parseFloat(taxText.replace("Tax: $", "").trim());

            cy.get(this.total)
              .invoke("text")
              .then((totalText) => {
                const total = parseFloat(
                  totalText.replace("Total: $", "").trim()
                );

                // total = itemTotal + tax
                expect(total).to.eq(itemTotal + tax);
              });
          });
      });
    return this;
  }

  clickFinish() {
    cy.get(this.finishBtn).click();
    return new CheckoutCompletePage();
  }
}
