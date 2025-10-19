import { faker } from "@faker-js/faker";

describe("POST – Create User", () => {
  it("Successfully creates user with valid dataVysvetli toto este ", () => {
    const userData = {
      name: faker.person.firstName(),
      job: faker.person.jobTitle(),
    };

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

    cy.request("POST", "https://reqres.in/api/users", userData).then(
      (response) => {
        expect(response.status).to.eq(201);
        expect(response.headers["content-type"]).to.include("application/json");
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("createdAt");

        expect(response.body).to.be.jsonSchema(userSchema);
      }
    );
  });
});
