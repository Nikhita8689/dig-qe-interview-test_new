class InputsPage {
  get input() {
    return $('input');
  }

  async set(value) {
    await this.input.waitForDisplayed();

    await this.input.click();

    // 🔥 PROPER CLEAR (this is the key fix)
    await browser.keys(['Control', 'a']);
    await browser.keys('Backspace');

    await this.input.setValue(value);
  }

  async getValue() {
    return await this.input.getValue();
  }
}

export default new InputsPage();