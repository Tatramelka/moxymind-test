describe("GET – List Users", () => {
  it("Successfully validates,compares and counts data in response", () => {
    const apiKey = Cypress.env("reqres_api_key");
    cy.log(`Using API key: ${apiKey}`);
    cy.log("Sending POST request");

    cy.request({
      method: "GET",
      url: "https://reqres.in/api/users?page=2",
      headers: {
        "x-api-key": apiKey,
      },
    }).then((response) => {
      cy.log("Receiving response");
      cy.log("Validating response");
      expect(response.status).to.eq(200);
      expect(response.headers["content-type"]).to.include("application/json");

      expect(response.body).to.include.keys(
        "page",
        "per_page",
        "total",
        "total_pages",
        "data"
      );

      const users = response.body.data;

      expect(response.body).to.have.property("total");
      expect(response.body.total).to.be.a("number").and.greaterThan(0);

      expect(users[0]).to.have.property("last_name").that.is.a("string");
      expect(users[1]).to.have.property("last_name").that.is.a("string");

      const userIds = users.map((user) => user.id).filter(Boolean);
      expect(userIds.length).to.eq(response.body.per_page);

      const calculatedTotalPages = response.body.total / response.body.per_page;
      expect(response.body.total_pages).to.eq(calculatedTotalPages);

      users.forEach((user) => {
        expect(user.id).to.be.a("number");
        expect(user.email).to.be.a("string");
        expect(user.first_name).to.be.a("string");
        expect(user.last_name).to.be.a("string");
        expect(user.avatar).to.be.a("string");
      });
    });
  });
});
