# POM_Pattern_Task2

A Playwright end-to-end test automation project for **The Internet (Herokuapp) — Dynamic Loading** (`https://the-internet.herokuapp.com/dynamic_loading/1`) built in JavaScript using a layered **Page Object Model (POM)** architecture.

---

## Folder Structure

```text
POM_Pattern_Task2/
├── .github/
│   └── workflows/
│       └── playwright.yml                  # GitHub Actions CI workflow
├── tests/
│   ├── BaseLibrary/
│   │   └── BaseClass.spec.js               # Navigation (navigateTo) & teardown (closeBrowser)
│   ├── PageObject/
│   │   └── DynamicLoadingPage.spec.js      # Locators for Start button & hidden Hello World heading
│   ├── PageAction/
│   │   └── DynamicLoadingAction.spec.js    # Actions to trigger loading & wait for visible text
│   ├── PageScript/
│   │   └── task2-dynamic.spec.js           # Dynamic loading verification test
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
| **Base Library** | `tests/BaseLibrary/BaseClass.spec.js` | `BaseClass` | Wraps `page.goto(url)` (`navigateTo`) and `page.close()` (`closeBrowser`). |
| **Page Object** | `tests/PageObject/DynamicLoadingPage.spec.js` | `DynamicLoadingPage` | Stores locators: `startButton` (`#start button`) and `helloWorldText` (`#finish h4`). |
| **Page Action** | `tests/PageAction/DynamicLoadingAction.spec.js` | `DynamicLoadingAction` | Implements `clickStartButton()` and `getHelloWorldText()` (waits for `visible` state before reading `textContent`). |
| **Page Script** | `tests/PageScript/task2-dynamic.spec.js` | — | Runs the dynamic loading verification test. |

---

## Automated Test Flow (`task2-dynamic.spec.js`)

**Test:** `Verify Dynamic Loading using POM`

1. Navigates to `https://the-internet.herokuapp.com/dynamic_loading/1` via `base.navigateTo()`.
2. Clicks the **Start** button (`dynamicAction.clickStartButton()`).
3. Waits for `#finish h4` to become visible via `dynamicAction.getHelloWorldText()`.
4. Trims and asserts that the rendered text equals `'Hello World!'`.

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
   cd POM_Pattern_Task2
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

   # Run the dynamic loading test in headed mode
   npx playwright test tests/PageScript/task2-dynamic.spec.js --headed

   # Run on Chromium only
   npx playwright test tests/PageScript/task2-dynamic.spec.js --project=chromium

   # View the HTML test report
   npx playwright show-report
   ```
