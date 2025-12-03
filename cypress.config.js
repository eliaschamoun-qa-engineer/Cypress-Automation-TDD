const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportHeight: 900,
  viewportWidth: 1280,
  defaultCommandTimeout: 10000,
  chromeWebSecurity: false,
  e2e: {
    projectId: 'qb54bb',
    experimentalPromptCommand: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('@applitools/eyes-cypress')(on, config);
    },    
  },
});


