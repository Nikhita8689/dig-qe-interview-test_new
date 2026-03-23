import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import CheckboxesPage from "../pageobjects/checkboxes.page.js";

Given(/^I am on the Checkboxes page$/, async function () {
    await browser.url('https://the-internet.herokuapp.com/checkboxes');
});

When(/^I select checkbox (\d+)$/, async function (index) {
    await CheckboxesPage.select(parseInt(index));
});

Then(/^The checkbox (\d+) should be checked$/, async function (index) {
    const result = await CheckboxesPage.isChecked(parseInt(index));
    expect(result).toBe(true);
});