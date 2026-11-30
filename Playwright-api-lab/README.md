# Playwright-api-lab

A Playwright API test automation suite for **Restful-Booker** (`https://restful-booker.herokuapp.com`), migrating a sequential Postman API collection into Playwright's `APIRequestContext` (`request` fixture) with schema validation, negative testing, and HTML reporting.

---

## Folder Structure

```text
Playwright-api-lab/
├── .github/
│   └── workflows/
│       └── playwright.yml              # GitHub Actions CI workflow
├── tests/
│   └── api/
│       └── week3-migration.spec.js     # Sequential Booking API CRUD, auth, schema & negative tests
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js                # API-Suite config (baseURL, JSON headers, sequential mode)
└── README.md
```

---

## Configuration Highlights (`playwright.config.js`)

- **Test Directory:** `./tests/api`
- **Execution Mode:** `fullyParallel: false` (ensures sequential CRUD state consistency)
- **Project:** `API-Suite`
  - `baseURL`: `https://restful-booker.herokuapp.com`
  - `extraHTTPHeaders`: `Accept: application/json`, `Content-Type: application/json`
- **Reporter:** `html`

---

## Automated API Test Coverage (`week3-migration.spec.js`)

**Suite:** `Week-3 Postman Migration: Booking API Suite` (`test.describe.serial`)

| Step | Method & Endpoint | Description & Assertions |
| :-: | :--- | :--- |
| **Setup** | `POST /auth` | Authenticates with demo credentials (`admin` / `password123`) in `beforeAll`, asserts `200`, and stores `authToken`. |
| **1** | `POST /booking` | Creates a booking with dynamic `firstname` (`Amit_<timestamp>`), asserts `200` and `bookingid`, and stores `bookingId`. |
| **2** | `GET /booking/:id` | Fetches the created booking, asserts `200`, validates response structure & types via `assertBookingSchema()`, and checks booking fields. |
| **3** | `PUT /booking/:id` | Updates `totalprice` (`3200`) and `bookingdates.checkout` (`2026-12-10`) using `Cookie: token=<authToken>`, asserts `200`, and validates schema & updated values. |
| **4** | `DELETE /booking/:id` *(Negative)* | Sends `DELETE` without an auth cookie and asserts `403`. |
| **5** | `DELETE /booking/:id` + `GET /booking/:id` | Deletes the booking with `Cookie: token=<authToken>` (asserts `201`), then sends `GET /booking/:id` and asserts `404`. |

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

---

## Setup & Running Tests

1. **Navigate to the project directory:**
   ```bash
   cd Playwright-api-lab
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the API test suite:**
   ```bash
   # Run all API tests
   npx playwright test

   # Run the API-Suite project explicitly
   npx playwright test --project=API-Suite

   # View the HTML test report
   npx playwright show-report
   ```
