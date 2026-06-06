const { expect } = require("@playwright/test");

class BasePage {
  constructor(page) {
    this.page = page;
  }

  locator(selector) {
    this.ensureSelectorIsConfigured(selector);
    return this.page.locator(selector);
  }

  async fill(selector, value) {
    await this.locator(selector).fill(value);
  }

  async click(selector) {
    await this.locator(selector).click();
  }

  async expectVisible(selector) {
    await expect(this.locator(selector)).toBeVisible();
  }

  ensureSelectorIsConfigured(selector) {
    if (!selector) {
      throw new Error(
        `Selector yapılandırılmamış: "${selector}". src/selectors/register.selectors.js dosyasını doldurun.`
      );
    }
  }
}

module.exports = { BasePage };
