# SauceDemo_POM_Pattern

A Playwright end-to-end test automation framework for **Sauce Demo** (`https://www.saucedemo.com/`) built in JavaScript using a layered **Page Object Model (POM)** architecture with automated full-page screenshot capture on test teardown.

---

## Folder Structure

```text
SauceDemo_POM_Pattern/
├── .github/
│   └── workflows/
│       └── playwright.yml                  # GitHub Actions CI workflow
├── screenshots/
│   └── Add to Cart test.png                # Full-page screenshot captured by afterEach hook
├── tests/
│   ├── BaseLibrary/
│   │   └── BaseLibrary.spec.js             # Baseclass wrapping browser navigation & teardown
│   ├── PageObjects/
│   │   ├── LoginPageObject.spec.js         # Locators for Login page
│   │   └── AddToCartObject.spec.js         # Locators for Cart, Checkout & Order Confirmation
│   ├── PageActions/
│   │   ├── LoginPageAction.spec.js         # Actions for Login page
│   │   └── AddToCartAction.spec.js         # Actions for Add to Cart & Checkout flow
│   ├── TestScript/
│   │   ├── LoginPageScript.spec.js         # Valid login test scenario
│   │   └── AddToCartScript.spec.js         # End-to-end Add to Cart & Checkout test scenario
│   ├── Screenshot.js                       # Global afterEach hook saving full-page screenshots
│   └── example.spec.js                     # Default Playwright sample test
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js                    # Playwright config (Chromium/Firefox/WebKit, HTML reporter)
└── README.md
```

---

## Framework Layers

| Layer | File | Class | Responsibility |
| :--- | :--- | :--- | :--- |
| **Base Library** | `tests/BaseLibrary/BaseLibrary.spec.js` | `Baseclass` | Provides `launchbrowser(url)` (`page.goto`) and `closebrowser()` (`page.close`). |
| **Page Objects** | `tests/PageObjects/LoginPageObject.spec.js` | `LoginPageObjects` | Extends `Baseclass`; stores XPath locators for `username`, `password`, and `loginButton`. |
| **Page Objects** | `tests/PageObjects/AddToCartObject.spec.js` | `AddToCart` | Extends `Baseclass`; stores XPath locators for adding `Sauce Labs Fleece Jacket`, cart icon, checkout form fields, and order confirmation heading. |
| **Page Actions** | `tests/PageActions/LoginPageAction.spec.js` | `LoginPageActions` | Extends `LoginPageObjects`; implements `enterusername()`, `enterpassword()`, `clicktologin()`, and `closeBrowser()`. |
| **Page Actions** | `tests/PageActions/AddToCartAction.spec.js` | `AddToCartAction` | Extends `AddToCart`; implements cart, checkout form, finish, and `getConfirmationMessage()` actions. |
| **Test Scripts** | `tests/TestScript/LoginPageScript.spec.js`, `AddToCartScript.spec.js` | — | Executes login and end-to-end checkout tests. |
| **Screenshot Hook** | `tests/Screenshot.js` | — | `test.afterEach` hook that captures a full-page PNG screenshot to `screenshots/<testTitle>.png`. |

---

## Automated Test Coverage

### 1. Login Test (`LoginPageScript.spec.js`)
- **Suite:** `Login Tests` → `Valid login test`
- **Flow:** Navigates to `https://www.saucedemo.com/`, enters `standard_user` / `secret_sauce`, and clicks **Login**.

### 2. Add to Cart & Checkout Test (`AddToCartScript.spec.js`)
- **Suite:** `Add to Cart Tests` → `Add to Cart test`
- **Flow:**
  1. Logs in to `https://www.saucedemo.com/` with `standard_user` / `secret_sauce`.
  2. Adds **Sauce Labs Fleece Jacket** to the cart and opens the shopping cart.
  3. Clicks **Checkout**, fills First Name (`Prajkta`), Last Name (`Lohar`), and Postal Code (`12345`), and clicks **Continue**.
  4. Clicks **Finish**, asserts the confirmation message equals `'Thank you for your order!'`, and captures a full-page screenshot via `Screenshot.js`.

---

## Configuration Highlights (`playwright.config.js`)

- **Test Directory:** `./tests`
- **Browser Projects:** `chromium`, `firefox`, `webkit`
- **Trace:** `on-first-retry`
- **Reporter:** `html`

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

---

## Setup & Running Tests

1. **Navigate to the project directory:**
   ```bash
   cd SauceDemo_POM_Pattern
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Run tests:**
   ```bash
   # Run all tests
   npx playwright test

   # Run the Add to Cart test in headed Chromium
   npx playwright test tests/TestScript/AddToCartScript.spec.js --project=chromium --headed

   # Run the Login test in headed Chromium
   npx playwright test tests/TestScript/LoginPageScript.spec.js --project=chromium --headed

   # View the HTML test report
   npx playwright show-report
   ```
