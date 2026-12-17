const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://practicesoftwaretesting.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    video: false,
    retries: {
      runMode: 1,
      openMode: 0
    },
    viewportWidth: 1365,
    viewportHeight: 900,
    defaultCommandTimeout: 20000,
    requestTimeout: 10000,
    responseTimeout: 15000,
    setupNodeEvents(on, config) {
      return config;
    }
  }
});
