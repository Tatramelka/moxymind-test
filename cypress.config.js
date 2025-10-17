const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com/",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    chromeWebSecurity: false,
    video: false,
    proxy: false,
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
