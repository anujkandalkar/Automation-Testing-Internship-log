# Automation-Testing-Internship-log

A structured repository documenting automation testing frameworks, scripts, and hands-on projects developed during my Automation Testing Internship.

---

## Repository Overview

| Project | Target Application | Framework & Language | Architecture | Status |
| :--- | :--- | :--- | :--- | :--- |
| [`OHRM_POMSampleDesign`](./OHRM_POMSampleDesign) | [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com) | Playwright (`@playwright/test` `^1.65.1`), JavaScript | Layered Page Object Model (POM) & CI | Completed |
| [`ATExercise_RegistrationPOMdesign`](./ATExercise_RegistrationPOMdesign) | [Automation Exercise](https://www.automationexercise.com/) | Playwright (`@playwright/test` `^1.65.1`), JavaScript | Layered POM with Inheritance & CI | Completed |
| [`POM_Pattern_Task2`](./POM_Pattern_Task2) | [The Internet — Dynamic Loading](https://the-internet.herokuapp.com/dynamic_loading/1) | Playwright (`@playwright/test` `^1.65.1`), JavaScript | Layered POM (Dynamic Wait Handling) & CI | Completed |
| [`POM_Pattern_Task3`](./POM_Pattern_Task3) | [The Internet — Multiple Windows](https://the-internet.herokuapp.com/windows) | Playwright (`@playwright/test` `^1.65.1`), JavaScript | Layered POM (Multi-Tab `Promise.all`) & CI | Completed |
| [`Playwright-api-lab`](./Playwright-api-lab) | [Restful-Booker API](https://restful-booker.herokuapp.com) | Playwright (`@playwright/test` `^1.65.1`), JavaScript | API Testing (`request` fixture, Serial CRUD) & CI | Completed |
| [`SauceDemo_POM_Pattern`](./SauceDemo_POM_Pattern) | [Sauce Demo](https://www.saucedemo.com/) | Playwright (`@playwright/test` `^1.65.2`), JavaScript | Layered POM with Screenshot Hook & CI | Completed |

---

## Repository Structure

```text
Automation-Testing-Internship-log/
├── ATExercise_RegistrationPOMdesign/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── tests/
│   │   ├── CommonMethods/
│   │   │   └── CommonMethods.spec.js           # Reusable wait utility
│   │   ├── BaseLibrary/
│   │   │   └── BaseClass.spec.js               # Browser navigation & teardown wrapper
│   │   ├── PageObjects/
│   │   │   └── RegistrationObjects.spec.js     # Registration & account deletion locators
│   │   ├── PageActions/
│   │   │   └── RegistrationActions.spec.js     # Registration actions & assertions
│   │   ├── TestScripts/
│   │   │   └── RegistrationTestScript.spec.js  # End-to-end user registration & deletion test
│   │   └── example.spec.js                     # Default Playwright sample test
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # Playwright config (Chromium, 90s timeout, video: 'on')
│   └── README.md                               # Detailed framework documentation
├── OHRM_POMSampleDesign/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── tests/
│   │   ├── BaseLibrary/
│   │   │   └── BaseClass.spec.js               # Browser launch, navigation & teardown wrapper
│   │   ├── PageObjects/
│   │   │   ├── LoginPageObjects.spec.js        # Login page locators
│   │   │   ├── AdminPageObjects.spec.js        # Admin User Role search locators
│   │   │   ├── AdminPageStatusObject.spec.js   # Admin Add, Search & Delete locators
│   │   │   └── MyinfopageObject.spec.js        # My Info (Personal Details) locators
│   │   ├── PageActions/
│   │   │   ├── LoginPageActions.spec.js        # Login page actions
│   │   │   ├── AdminPageActions.spec.js        # Admin User Role search actions
│   │   │   ├── AdminPageStatusAction.spec.js   # Admin Add, Search & Delete actions
│   │   │   └── MyinfoPageaction.spec.js        # My Info (Personal Details) actions
│   │   └── TestScripts/
│   │       ├── LoginTestScript.spec.js         # Login scenario
│   │       ├── AdminTestScript.spec.js         # Admin role search scenario
│   │       ├── AdminPageStatusScript.spec.js   # Admin user creation, search & deletion scenario
│   │       └── MyinfoPageScript.spec.js        # My Info personal details update scenario
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # Playwright config (Chromium, HTML reporter)
│   └── README.md                               # Detailed framework documentation
├── POM_Pattern_Task2/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── tests/
│   │   ├── BaseLibrary/
│   │   │   └── BaseClass.spec.js               # Navigation & teardown wrapper
│   │   ├── PageObject/
│   │   │   └── DynamicLoadingPage.spec.js      # Dynamic loading locators
│   │   ├── PageAction/
│   │   │   └── DynamicLoadingAction.spec.js    # Dynamic loading actions & visibility wait
│   │   ├── PageScript/
│   │   │   └── task2-dynamic.spec.js           # Dynamic loading test script
│   │   └── example.spec.js                     # Default Playwright sample test
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # Playwright config (Chromium/Firefox/WebKit, video: 'on')
│   └── README.md                               # Detailed framework documentation
├── POM_Pattern_Task3/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── tests/
│   │   ├── BaseLibrary/
│   │   │   └── BaseClass.spec.js               # Manual Chromium launch, context/page & close
│   │   ├── PageObject/
│   │   │   └── ClickPageObject.spec.js         # Link & New Window heading locators
│   │   ├── PageAction/
│   │   │   └── ClickPageAction.spec.js         # Multi-tab Promise.all handler
│   │   ├── PageScript/
│   │   │   └── ClickPageScript.Spec.js         # New tab handling test script
│   │   └── example.spec.js                     # Default Playwright sample test
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # Playwright config (Chromium/Firefox/WebKit, video: 'on')
│   └── README.md                               # Detailed framework documentation
├── Playwright-api-lab/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── tests/api/
│   │   └── week3-migration.spec.js             # Sequential Booking API CRUD, schema & negative tests
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # API-Suite config (baseURL, JSON headers, sequential)
│   └── README.md                               # Detailed API suite documentation
├── SauceDemo_POM_Pattern/
│   ├── .github/workflows/playwright.yml        # GitHub Actions CI workflow
│   ├── screenshots/
│   │   └── Add to Cart test.png                # Full-page screenshot captured by afterEach hook
│   ├── tests/
│   │   ├── BaseLibrary/
│   │   │   └── BaseLibrary.spec.js             # Browser launch & teardown wrapper
│   │   ├── PageObjects/
│   │   │   ├── LoginPageObject.spec.js         # Login page locators
│   │   │   └── AddToCartObject.spec.js         # Cart, checkout & confirmation locators
│   │   ├── PageActions/
│   │   │   ├── LoginPageAction.spec.js         # Login page actions
│   │   │   └── AddToCartAction.spec.js         # Add to cart & checkout actions
│   │   ├── TestScript/
│   │   │   ├── LoginPageScript.spec.js         # Login scenario
│   │   │   └── AddToCartScript.spec.js         # End-to-end add to cart & checkout scenario
│   │   ├── Screenshot.js                       # Global afterEach full-page screenshot hook
│   │   └── example.spec.js                     # Default Playwright sample test
│   ├── package.json
│   ├── package-lock.json
│   ├── playwright.config.js                    # Playwright config (Chromium/Firefox/WebKit, HTML reporter)
│   └── README.md                               # Detailed framework documentation
├── Jenkinsfile                                 # Jenkins declarative pipeline for OHRM_POMSampleDesign
└── README.md
```

---

## Projects Included

### 1. OHRM_POMSampleDesign

An end-to-end Playwright test automation framework for **OrangeHRM** built in JavaScript using a layered **Page Object Model (POM)** design (`BaseLibrary` → `PageObjects` → `PageActions` → `TestScripts`).

#### Automated Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **Login** | `LoginTestScript.spec.js` | Launches OrangeHRM, logs in with demo credentials, and verifies navigation to `/dashboard`. |
| 2 | **Admin Role Search** | `AdminTestScript.spec.js` | Navigates to **Admin**, filters by **User Role** (`Admin`), and verifies the `(<count>) Record(s) Found` result text. |
| 3 | **Admin User Lifecycle** | `AdminPageStatusScript.spec.js` | Creates a new system user with a dynamic username, searches for the user, deletes the record, confirms deletion, and verifies the `Success` toast notification. |
| 4 | **My Info Update** | `MyinfoPageScript.spec.js` | Navigates to **My Info → Personal Details**, updates First, Middle, and Last Name, saves changes, and verifies the `Success` toast notification. |

> For full locator/action mappings and detailed usage, see [`OHRM_POMSampleDesign/README.md`](./OHRM_POMSampleDesign/README.md).

---

### 2. ATExercise_RegistrationPOMdesign

An end-to-end Playwright test automation framework for **Automation Exercise** built in JavaScript using a 5-layer POM inheritance chain (`CommonMethods` → `BaseClass` → `RegistrationPageObjects` → `RgistrationActionclass` → `RegistrationTestScript`), complete with video recording and a GitHub Actions CI workflow.

#### Automated Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **User Registration & Cleanup** | `RegistrationTestScript.spec.js` | Registers a new user with a dynamic email, fills personal/address details, verifies `Account Created!`, then deletes the account and verifies `Account Deleted!`. |

> For full architecture details and usage, see [`ATExercise_RegistrationPOMdesign/README.md`](./ATExercise_RegistrationPOMdesign/README.md).

---

### 3. POM_Pattern_Task2

A Playwright POM automation project targeting **The Internet — Dynamic Loading** (`dynamic_loading/1`), demonstrating explicit visibility waiting on dynamically rendered elements.

#### Automated Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **Dynamic Loading** | `task2-dynamic.spec.js` | Clicks **Start**, waits for `#finish h4` to become visible, and asserts the text equals `Hello World!`. |

> For full details and usage, see [`POM_Pattern_Task2/README.md`](./POM_Pattern_Task2/README.md).

---

### 4. POM_Pattern_Task3

A Playwright POM automation project targeting **The Internet — Multiple Windows** (`/windows`), demonstrating multi-tab handling using `Promise.all` with `waitForEvent('page')`.

#### Automated Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **New Tab Handling** | `ClickPageScript.Spec.js` | Opens a new browser tab by clicking **Click Here**, waits for load state, and verifies the `New Window` heading. |

> For full details and usage, see [`POM_Pattern_Task3/README.md`](./POM_Pattern_Task3/README.md).

---

### 5. Playwright-api-lab

A Playwright API testing suite targeting **Restful-Booker** (`https://restful-booker.herokuapp.com`), migrating a sequential Postman workflow into Playwright's `APIRequestContext` (`request` fixture) with schema validation and negative testing.

#### Automated API Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **Booking API CRUD & Auth** | `week3-migration.spec.js` | Authenticates via `POST /auth`, creates a booking (`POST`), validates schema (`GET`), updates price/checkout (`PUT`), verifies `403` on unauthenticated `DELETE`, and deletes + verifies `404`. |

> For full endpoint details and usage, see [`Playwright-api-lab/README.md`](./Playwright-api-lab/README.md).

---

### 6. SauceDemo_POM_Pattern

A Playwright POM automation framework for **Sauce Demo** (`https://www.saucedemo.com/`) built in JavaScript with a layered architecture (`BaseLibrary` → `PageObjects` → `PageActions` → `TestScript`) and an `afterEach` full-page screenshot hook (`Screenshot.js`).

#### Automated Test Coverage

| # | Module / Operation | Test Script | Summary |
| :-: | :--- | :--- | :--- |
| 1 | **Login** | `LoginPageScript.spec.js` | Launches Sauce Demo and logs in with `standard_user` / `secret_sauce`. |
| 2 | **Add to Cart & Checkout** | `AddToCartScript.spec.js` | Logs in, adds **Sauce Labs Fleece Jacket** to the cart, completes checkout, asserts `Thank you for your order!`, and saves a full-page screenshot. |

> For full details and usage, see [`SauceDemo_POM_Pattern/README.md`](./SauceDemo_POM_Pattern/README.md).

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

### Setup & Execution

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anujkandalkar/Automation-Testing-Internship-log.git
   cd Automation-Testing-Internship-log/<project-folder>
   ```
   *(Replace `<project-folder>` with `OHRM_POMSampleDesign`, `ATExercise_RegistrationPOMdesign`, `POM_Pattern_Task2`, `POM_Pattern_Task3`, `Playwright-api-lab`, or `SauceDemo_POM_Pattern`.)*

2. **Install dependencies and Playwright browsers:**
   ```bash
   npm install
   npx playwright install
   ```

3. **Run the test suite:**
   ```bash
   # Run all tests (headless)
   npx playwright test

   # Run all tests in headed mode
   npx playwright test --headed

   # Open Playwright UI Mode
   npx playwright test --ui

   # View the HTML test report
   npx playwright show-report
   ```

---

## CI/CD — Running with Jenkins

The repository includes a declarative [`Jenkinsfile`](./Jenkinsfile) configured to run **`OHRM_POMSampleDesign`** in Jenkins:

1. **Checkout Code** — Clones the repository from GitHub (`checkout scm`).
2. **Check Environment** — Verifies `node`, `npm`, and `git` versions.
3. **Install Dependencies** — Runs `npm ci` inside `OHRM_POMSampleDesign`.
4. **Install Playwright Browser** — Runs `npx playwright install chromium`.
5. **Execute Playwright Tests** — Runs `npx playwright test` and archives `playwright-report/**` and `test-results/**` as build artifacts.

---

## Author

- **Anuj Kandalkar** — [@anujkandalkar](https://github.com/anujkandalkar)
