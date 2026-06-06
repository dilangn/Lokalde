const { BasePage } = require('./BasePage');
const { registerSelectors } = require('../selectors/register.selectors');
const { routes } = require('../config/routes');

class RegisterEmailPage extends BasePage {
  async goto() {
    await this.page.goto(routes.register);
  }

  async submitEmail(email) {
    await this.fill(registerSelectors.stepOne.emailInput, email);
    await this.click(registerSelectors.stepOne.continueButton);
  }
}

module.exports = { RegisterEmailPage };
