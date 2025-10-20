const { defineConfig } = require("cypress");

const fs = require("fs");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com/",

    specPattern: "cypress/e2e/**/*.cy.js",

    supportFile: "cypress/support/e2e.js",

    chromeWebSecurity: false,

    video: false,

    proxy: false,

    setupNodeEvents(on, config) {
      const envFiles = [
        "cypress/env/sauce_demo_env.json",

        "cypress/env/reqres_env.json",
      ];

      envFiles.forEach((filePath) => {
        if (fs.existsSync(filePath)) {
          const envFile = fs.readFileSync(filePath, "utf-8");

          const envConfig = JSON.parse(envFile);

          config.env = { ...config.env, ...envConfig };
        }
      });

      return config;
    },
  },
});
