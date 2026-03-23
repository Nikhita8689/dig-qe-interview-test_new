import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import InputsPage from "../pageobjects/inputs.page.js";

Given(/^I am on the inputs page$/, async function () {
  await browser.url("https://the-internet.herokuapp.com/inputs");
});

When(/^I enter "(\d+)"$/, async function (num) {
  this.num = num;
  await InputsPage.set(num);
});

Then(/^The input value should be the number I entered$/, async function () {
  const value = await InputsPage.getValue();

  expect(Number(value)).toBe(Number(this.num));
});