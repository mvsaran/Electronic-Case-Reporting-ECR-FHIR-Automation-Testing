const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://hapi.fhir.org/baseR4", // Hosted HAPI server
    env: {
      fhirBaseUrl: "https://hapi.fhir.org/baseR4"
    },
    video: false,
    reporter: "spec",
  },
});
