const { defineConfig } = require("cypress");
const fs = require("fs"); // 🟢 Dôležité — načítanie Node.js modulu pre filesystem

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com/",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    chromeWebSecurity: false,
    video: false,
    proxy: false,

    setupNodeEvents(on, config) {
      // 🔹 Načítanie env JSON súboru
      const envFile = fs.readFileSync(
        "cypress/env/sauce_demo_env.json",
        "utf-8"
      );
      const envConfig = JSON.parse(envFile);

      // 🔹 Spojenie s existujúcim config.env
      config.env = { ...config.env, ...envConfig };

      return config;
    },
  },
});
