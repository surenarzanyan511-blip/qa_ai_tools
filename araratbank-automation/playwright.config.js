const path = require("path");
const { defineConfig, devices } = require("@playwright/test");

require("dotenv").config({ path: path.resolve(__dirname, ".env") });

module.exports = defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  timeout: 90 * 1000,
  expect: { timeout: 15000 },
  fullyParallel: true,
  workers: process.env.CI ? 1 : 2,
  retries: 1,
  forbidOnly: true,
  reporter: process.env.CI
    ? [["list"], ["html", { outputFolder: "./report", open: "never" }], ["junit", { outputFile: "./test-reports/junit.xml" }]]
    : [["list"], ["html", { outputFolder: "./report", open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL || "https://www.araratbank.am",
    actionTimeout: 15000,
    navigationTimeout: 60000,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 800 } } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] } },
  ],
});
