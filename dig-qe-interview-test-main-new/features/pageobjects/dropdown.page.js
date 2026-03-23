class DropdownPage {
  get dropdown() {
    return $("#dropdown");
  }

  async select(option) {
    await this.dropdown.selectByVisibleText(option);
  }

  async selectedOptionText() {
    const selected = await $("#dropdown option:checked");
    return await selected.getText();
  }
}

export default new DropdownPage();