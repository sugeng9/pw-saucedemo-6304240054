# Otomasi Pengujian Saucedemo

[![Playwright Tests](https://github.com/sugeng9/pw-saucedemo-6304240054/actions/workflows/playwright.yml/badge.svg)](https://github.com/sugeng9/pw-saucedemo-6304240054/actions/workflows/playwright.yml)

Proyek otomasi pengujian end-to-end untuk https://www.saucedemo.com menggunakan Playwright, dengan Page Object Model, fixture, dan GitHub Actions.

## Prasyarat

- Node.js LTS
- Git
- Browser Playwright (dipasang lewat perintah di bawah)

## Cara menjalankan test di lokal

```bash
npm ci
npx playwright install --with-deps
npx playwright test
npx playwright show-report
```

Untuk menjalankan satu browser saja:

```bash
npx playwright test --project=chromium
```

Password akun uji dibaca dari environment variable `SAUCE_PASSWORD`. Jika tidak diatur, nilai default `secret_sauce` dipakai.

## Struktur folder

```
pw-saucedemo/
├── .github/workflows/playwright.yml   # workflow GitHub Actions
├── pages/                             # page object (Login, Inventory, Cart, Checkout)
├── tests/                             # file test dan fixture
├── playwright.config.js               # konfigurasi Playwright
└── package.json
```

## Browser yang diuji

Chromium, Firefox, dan WebKit dijalankan secara paralel di CI menggunakan `strategy.matrix`.
