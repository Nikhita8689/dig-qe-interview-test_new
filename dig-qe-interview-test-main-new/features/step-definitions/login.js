import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";

import LoginPage from "../pageobjects/login.page.js";
import SecurePage from "../pageobjects/secure.page.js";

Given(/^I am on the login page$/, async function () {
  await LoginPage.open();
});

When(/^I login with (.+) and (.+)$/, async function (username, password) {
  await LoginPage.login(username, password);
});

Then(/^I should see a flash message saying (.*)$/, async function (message) {
  const flash = await SecurePage.flashAlert;

  await flash.waitForDisplayed({ timeout: 5000 });

  const text = await flash.getText();

  console.log("FLASH:", text);

  expect(text).toContain(message);
});