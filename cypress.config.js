import { defineConfig } from "cypress";
import viteConfig from "./vite.config.js";

export default defineConfig({
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
      viteConfig
    },
    indexHtmlFile: "cypress/support/component-index.html",
    supportFile: "cypress/support/component.js",
    specPattern: "cypress/component/**/*.cy.{js,jsx,ts,tsx}"
  },
  video: true,
  screenshotOnRunFailure: true
});
