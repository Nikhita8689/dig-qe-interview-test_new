class CheckboxesPage {

  get checkboxes() {
    return $$('input[type="checkbox"]');
  }

  async select(index) {
    const checkbox = (await this.checkboxes)[index - 1];

    await checkbox.waitForDisplayed();

    if (!(await checkbox.isSelected())) {
      await checkbox.click();
    }
  }

  async isChecked(index) {
    const checkbox = (await this.checkboxes)[index - 1];
    return await checkbox.isSelected();
  }
}

export default new CheckboxesPage();