# Medifinder Register Playwright Tests

Bu proje, `https://www.medifinder.com/tr/register/` kayıt akışının pozitif testini içerir.

Akış:

1. Kayıt sayfasında e-posta girilir ve devam edilir.
2. Profil formu doldurulur.
3. `Hesap oluştur` sonrası URL `https://www.medifinder.com/tr/onboarding/?from=register` olursa test başarılı sayılır.

## Kurulum

```bash
npm install
npx playwright install chromium
```

## Selector'ları Doldurma

Selector değerlerini şu dosyadan değiştir:

```text
src/selectors/register.selectors.js
```

Playwright `locator` desteklediği için CSS, ID veya XPath kullanabilirsin:

```js
emailInput: "#email";
emailInput: 'input[name="email"]';
emailInput: '//input[@name="email"]';
emailInput: 'xpath=//input[@name="email"]';
```

## Test Verisi

Testte kullanılan kullanıcı bilgilerini buradan değiştirebilirsin:

```text
src/test-data/register.data.js
```

E-posta her koşuda otomatik benzersiz üretilir.

## Çalıştırma

```bash
npm test
```

Tarayıcı açık çalıştırmak için:

```bash
npm run test:headed
```

UI modunda çalıştırmak için:

```bash
npm run test:ui
```

## Ortam Değişkenleri

Varsayılan `BASE_URL` değeri `https://www.medifinder.com` olarak ayarlıdır.

Gerekirse override edebilirsin:

```bash
$env:BASE_URL="https://www.medifinder.com"; npm test
```
