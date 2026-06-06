const registerSelectors = {
  stepOne: {
    emailInput: "#field-email",

    continueButton:
      "body > main > div.bg-white > main > form > div > div.Register-module-scss-module__y_d0VW__right > div > div:nth-child(2) > button",
  },

  stepTwo: {
    emailInput: "#field-username",
    usernameInput: "#field-username",
    passwordInput: "#field-password",
    passwordConfirmInput: "#field-confirm_password",

    countrySelect:
      "body > main > div.bg-white > main > form > div > div > div > div.Register-module-scss-module__y_d0VW__formSteps > div:nth-child(2) > div.Register-module-scss-module__y_d0VW__formGrid > div:nth-child(5) > div > div > div > div.Select-module-scss-module___S-pMa__triggerContent",
    countryOption: "#country-options > div:nth-child(177)",
    citySelect:
      "body > main > div.bg-white > main > form > div > div > div > div.Register-module-scss-module__y_d0VW__formSteps > div:nth-child(2) > div.Register-module-scss-module__y_d0VW__formGrid > div:nth-child(6) > div > div > div > div.Select-module-scss-module___S-pMa__triggerContent",
    cityOption: "#city-options > div:nth-child(42)",

    termsCheckbox:
      "body > main > div.bg-white > main > form > div > div > div > div.Register-module-scss-module__y_d0VW__formSteps > div:nth-child(2) > div.Register-module-scss-module__y_d0VW__formActions > div > div > div.FormItem-module-scss-module__V1vxyW__container > label > input",
    createAccountButton:
      "body > main > div.bg-white > main > form > div > div > div > div.Register-module-scss-module__y_d0VW__formSteps > div:nth-child(2) > div.Register-module-scss-module__y_d0VW__formActions > button",
  },
};

module.exports = { registerSelectors };
