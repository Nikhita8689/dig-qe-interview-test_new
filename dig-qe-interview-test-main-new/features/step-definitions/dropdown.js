import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import DropdownPage from "../pageobjects/dropdown.page.js";

Given(/^I am on the Dropdown page$/, async function () {
  await browser.url("https://the-internet.herokuapp.com/dropdown");
});

When(/^I select "(.+)"$/, async function (option) {
  await DropdownPage.select(option);
});

Then(/^The dropdown value should be "(.+)"$/, async function (option) {
  const selected = await DropdownPage.selectedOptionText();
  expect(selected).toBe(option);
});