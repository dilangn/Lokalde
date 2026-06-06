const { test } = require('@playwright/test');
const { RegisterEmailPage } = require('../src/pages/RegisterEmailPage');
const { RegisterProfilePage } = require('../src/pages/RegisterProfilePage');
const { createRegisterUser } = require('../src/test-data/register.data');

test.describe('Medifinder kayıt akışı', () => {
  test('başarılı kullanıcı kaydı sonrası onboarding sayfasına yönlenir', async ({ page }) => {
    const user = createRegisterUser();
    const emailPage = new RegisterEmailPage(page);
    const profilePage = new RegisterProfilePage(page);

    await test.step('Kayıt sayfasına gidilir ve e-posta ile devam edilir', async () => {
      await emailPage.goto();
      await emailPage.submitEmail(user.email);
    });

    await test.step('Profil formu doldurulur', async () => {
      await profilePage.expectLoaded();
      await profilePage.fillProfile(user);
    });

    await test.step('Hesap oluşturulur ve onboarding yönlendirmesi doğrulanır', async () => {
      await profilePage.createAccount();
      await profilePage.expectRedirectedToOnboarding();
    });
  });
});
