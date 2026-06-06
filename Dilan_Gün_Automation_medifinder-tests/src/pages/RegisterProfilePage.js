const { expect } = require("@playwright/test");
const { BasePage } = require("./BasePage");
const { registerSelectors } = require("../selectors/register.selectors");
const { routes } = require("../config/routes");

class RegisterProfilePage extends BasePage {
  async expectLoaded() {
    await this.expectVisible(registerSelectors.stepTwo.usernameInput);
  }

  async fillProfile(user) {
    await this.fillIfEditable(registerSelectors.stepTwo.emailInput, user.email);
    await this.fill(registerSelectors.stepTwo.usernameInput, user.username);
    await this.fill(registerSelectors.stepTwo.passwordInput, user.password);
    await this.fill(
      registerSelectors.stepTwo.passwordConfirmInput,
      user.password
    );
    await this.selectDropdownValue(
      registerSelectors.stepTwo.countrySelect,
      registerSelectors.stepTwo.countryOption,
      user.country
    );
    await this.selectDropdownValue(
      registerSelectors.stepTwo.citySelect,
      registerSelectors.stepTwo.cityOption,
      user.city
    );
    await this.checkTerms();
  }

  async createAccount() {
    await this.click(registerSelectors.stepTwo.createAccountButton);
  }

  async expectRedirectedToOnboarding() {
    await expect(this.page).toHaveURL(routes.onboardingFromRegister);
  }

  async fillIfEditable(selector, value) {
    const field = this.locator(selector);

    if (await field.isEditable()) {
      await field.fill(value);
    }
  }

  async selectDropdownValue(selectSelector, optionSelector, value) {
    const select = this.locator(selectSelector);
    const tagName = await select.evaluate((element) =>
      element.tagName.toLowerCase()
    );

    if (tagName === "select") {
      await select.selectOption({ label: value });
      return;
    }

    await select.click();
    await this.click(this.resolveOptionSelector(optionSelector, value));
  }

  resolveOptionSelector(optionSelector, value) {
    if (typeof optionSelector === "function") {
      return optionSelector(value);
    }

    return optionSelector;
  }

  async checkTerms() {
    const checkbox = this.locator(registerSelectors.stepTwo.termsCheckbox);

    if (!(await checkbox.isChecked())) {
      await checkbox.check({ force: true });
    }
  }
}

module.exports = { RegisterProfilePage };
