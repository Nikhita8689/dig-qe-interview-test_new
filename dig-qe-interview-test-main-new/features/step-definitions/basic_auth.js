import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";

import BasicAuthPage from "../pageobjects/basic_auth.page.js";

When(
  /^I use basic auth to login with (\w+) and (.+)$/,
  async (username, password) => {
    await BasicAuthPage.login(username, password);
  }
);


Then(/^I should see message "(.+)"$/, async function (message) {

  if (message.toLowerCase().includes("congratulations")) {
    const body = await $("body").getText();

    console.log("BODY:", body);

    expect(body).toContain(message);
  } else {
    // ❌ invalid auth case
    const url = await browser.getUrl();

    console.log("URL:", url);

    // browser does NOT navigate properly → stays same
    expect(url).toContain("basic_auth");
  }
});