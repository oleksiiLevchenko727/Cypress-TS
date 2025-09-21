const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'hgbdkd',
  e2e: {
    
    defaultCommandTimeout: 10000,
    baseUrl: "https://telnyx.com",
     env: {
      shopUrl: "https://shop.telnyx.com",
      portalUrl: "https://portal.telnyx.com/#/login/sign-in",
      shopApp: "https://shop.app",
      supportUrl: "https://support.telnyx.com/"
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
