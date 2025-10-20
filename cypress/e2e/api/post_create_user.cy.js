import { faker } from "@faker-js/faker";

describe("POST – Create User", () => {
  it("Successfully creates user with valid data", () => {
    const apiKey = Cypress.env("reqres_api_key");
    cy.log(`Using API key: ${apiKey}`);

    const userData = {
      name: faker.person.firstName(),
      job: faker.person.jobTitle(),
    };
    cy.log("Generated test data:");
    console.log("User data:", userData);

    const userSchema = {
      type: "object",
      required: ["name", "job", "id", "createdAt"],
      properties: {
        name: { type: "string" },
        job: { type: "string" },
        id: { type: "string" },
        createdAt: { type: "string" },
      },
    };
    cy.log("Sending POST request");
    cy.request({
      method: "POST",
      url: "https://reqres.in/api/users",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: userData,
    }).then((response) => {
      cy.log("Receiving response");

      cy.log("Validating response");
      expect(response.status).to.eq(201);
      expect(response.headers["content-type"]).to.include("application/json");

      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("createdAt");

      expect(response.body).to.be.jsonSchema(userSchema);
    });
  });
});
