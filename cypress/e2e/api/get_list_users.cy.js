describe("GET – List Users", () => {
  it("Successfully validates,compares and counts data in response", () => {
    cy.request("GET", "https://reqres.in/api/users?page=2").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.headers["content-type"]).to.include("application/json");
      expect(response.body).to.have.all.keys(
        "page",
        "per_page",
        "total",
        "total_pages",
        "data",
        "support"
      );

      const users = response.body.data;

      //total_pages <= total
      expect(response.body.total_pages).to.be.lessThanOrEqual(
        response.body.total
      );

      expect(users[0].last_name).to.eq("Lawson");
      expect(users[1].last_name).to.eq("Ferguson");

      //total = number of ids
      const userIds = users.map((user) => user.id).filter(Boolean);
      expect(userIds.length).to.eq(response.body.total);

      //Bonus : Data types validation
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
