# POM_Pattern_Task3

A Playwright end-to-end test automation project for **The Internet (Herokuapp) — Multiple Windows** (`https://the-internet.herokuapp.com/windows`) built in JavaScript (CommonJS) using a layered **Page Object Model (POM)** architecture to handle multi-tab/new-window navigation.

---

## Folder Structure

```text
POM_Pattern_Task3/
├── .github/
│   └── workflows/
│       └── playwright.yml                  # GitHub Actions CI workflow
├── e2e/
│   └── example.spec.js                     # Additional Playwright sample spec
├── tests/
│   ├── BaseLibrary/
│   │   └── BaseClass.spec.js               # Manual Chromium launch, context/page setup, navigation & close
│   ├── PageObject/
│   │   └── ClickPageObject.spec.js         # Locators for 'Click Here' link & 'New Window' heading
│   ├── PageAction/
│   │   └── ClickPageAction.spec.js         # Handles new tab event via Promise.all & reads heading
│   ├── PageScript/
│   │   └── ClickPageScript.Spec.js         # Multi-tab handling test script
│   └── example.spec.js                     # Default Playwright sample test
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js                    # Playwright config (Chromium/Firefox/WebKit, video: 'on', HTML reporter)
└── README.md
```

---

## Framework Layers

| Layer | File | Class | Responsibility |
| :--- | :--- | :--- | :--- |
| **Base Library** | `tests/BaseLibrary/BaseClass.spec.js` | `BaseClass` | Launches headed Chromium (`chromium.launch({ headless: false })`), creates context/page (`openBrowser()`), navigates with `domcontentloaded` (`navigateTo(url)`), and closes browser (`closeBrowser()`). |
| **Page Object** | `tests/PageObject/ClickPageObject.spec.js` | `ClickPageObject` | Stores locators: `clickHereLink` (`getByText('Click Here')`) and `newWindowHeading` (`getByRole('heading', { name: 'New Window' })`). |
| **Page Action** | `tests/PageAction/ClickPageAction.spec.js` | `ClickPageActions` | Implements `openNewTab(clickPageObject)` using `Promise.all([page.context().waitForEvent('page'), clickHereLink.click()])` and `getNewWindowHeading(newPage)`. |
| **Page Script** | `tests/PageScript/ClickPageScript.Spec.js` | — | Executes the multi-tab opening and heading verification test. |

---

## Automated Test Flow (`ClickPageScript.Spec.js`)

**Test:** `Task 3 - Handle New Tab using Promise.all`

1. Launches Chromium and opens a new page via `baseClass.openBrowser()`.
2. Navigates to `https://the-internet.herokuapp.com/windows` via `baseClass.navigateTo()`.
3. Clicks **Click Here** while simultaneously listening for the new `page` event via `pageActions.openNewTab(pageObject)` and waits for the new tab to load.
4. Logs the new tab URL and heading, asserts the heading equals `'New Window'`, and closes the browser via `baseClass.closeBrowser()`.

---

## Configuration Highlights (`playwright.config.js`)

- **Test Directory:** `./tests`
- **Browser Projects:** `chromium`, `firefox`, `webkit`
- **Video Recording:** `on`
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
   cd POM_Pattern_Task3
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

   # Run the new-tab handling test
   npx playwright test tests/PageScript/ClickPageScript.Spec.js --project=chromium

   # View the HTML test report
   npx playwright show-report
   ```
