# Cypress Toolshop Framework

A JavaScript-only Cypress framework for UI and REST API testing of the shared [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/). UI interactions are grouped into page objects; API requests use Cypress `cy.request()` and the live API documented at `/api/documentation`.

## Project structure

```text
cypress-toolshop-framework/
├── cypress/
│   ├── e2e/
│   │   ├── api/
│   │   │   ├── auth.api.cy.js
│   │   │   ├── catalogue-data.api.cy.js
│   │   │   ├── contact.api.cy.js
│   │   │   └── products.api.cy.js
│   │   └── ui/
│   │       ├── admin.cy.js
│   │       ├── auth.cy.js
│   │       ├── cart-checkout.cy.js
│   │       ├── catalogue.cy.js
│   │       └── contact.cy.js
│   ├── fixtures/
│   │   ├── contactMessage.json
│   │   └── users.json
│   ├── pages/
│   │   ├── AdminPage.js
│   │   ├── BasePage.js
│   │   ├── CartPage.js
│   │   ├── ContactPage.js
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   └── ProductPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── .github/
│   └── workflows/
│       └── cypress.yml
├── .gitignore
├── cypress.config.js
├── cypress.env.example.json
├── package-lock.json
├── package.json
└── README.md
```

## Setup and run

1. Install Node.js 18 or newer.
2. Install project dependencies:

   ```bash
   npm install
   ```

3. Copy `cypress.env.example.json` to `cypress.env.json` and fill in the demo account values. This file is git-ignored; do not commit local credentials.

   ```json
   {
     "apiUrl": "https://api.practicesoftwaretesting.com",
     "adminEmail": "admin@practicesoftwaretesting.com",
     "customerEmail": "customer2@practicesoftwaretesting.com",
     "password": "welcome01"
   }
   ```

4. Open Cypress interactively or run headlessly:

   ```bash
   npm run cy:open
   npm run cy:run
   npm run cy:run:ui
   npm run cy:run:api
   ```

The app and API are public shared demos, so tests require network access and test data can change. UI specs avoid fixed product names/counts. Contact submission tests create a message in the public demo environment.

For GitHub Actions, add repository secrets named `CYPRESS_ADMIN_EMAIL`, `CYPRESS_CUSTOMER_EMAIL`, and `CYPRESS_PASSWORD`. The API URL is configured in the workflow.

## Framework choices and quality rules

- Page objects centralize selectors and browser actions; specs describe behavior rather than repeat CSS selectors.
- Use the app's `data-test` attributes where confirmed, and visibility/network-backed Cypress assertions instead of fixed waits.
- Keep account credentials in ignored `cypress.env.json`; use fixtures only for non-secret test payloads.
- API assertions check response shape and status, not mutable catalogue values.
- Avoid destructive admin operations in shared demo tests. Add test data only when the suite can safely isolate or clean it up.
- Cypress retries are limited to one run-mode retry to tolerate occasional public-demo network instability without hiding persistent failures.
- Keep selectors and endpoints in the page/API helper layer; update those mappings if the app UI or Swagger contract changes.

## Test coverage

| Feature | Test case | Type | File |
|---|---|---|---|
| Customer sign-in | Valid customer credentials navigate to account | UI | `cypress/e2e/ui/auth.cy.js` |
| Customer sign-in | Invalid credentials display feedback | UI | `cypress/e2e/ui/auth.cy.js` |
| Catalogue | Product links and category navigation are rendered | UI | `cypress/e2e/ui/catalogue.cy.js` |
| Product detail | Open a product from current catalogue | UI | `cypress/e2e/ui/catalogue.cy.js` |
| Cart/checkout | Add current product and open checkout | UI | `cypress/e2e/ui/cart-checkout.cy.js` |
| Contact | Submit valid message | UI | `cypress/e2e/ui/contact.cy.js` |
| Contact | Empty form validation | UI | `cypress/e2e/ui/contact.cy.js` |
| Admin navigation | Admin account exposes dashboard/product/category/message links | UI | `cypress/e2e/ui/admin.cy.js` |
| Authentication | Valid login returns bearer token | API | `cypress/e2e/api/auth.api.cy.js` |
| Authentication | Invalid login returns unauthorized | API | `cypress/e2e/api/auth.api.cy.js` |
| Authentication | Bearer token identifies current user | API | `cypress/e2e/api/auth.api.cy.js` |
| Products | Collection has pagination and product shape | API | `cypress/e2e/api/products.api.cy.js` |
| Products | Retrieve product by live collection id | API | `cypress/e2e/api/products.api.cy.js` |
| Catalogue data | Categories, category tree, and brands return arrays | API | `cypress/e2e/api/catalogue-data.api.cy.js` |
| Contact | Valid message accepted; missing required fields rejected | API | `cypress/e2e/api/contact.api.cy.js` |

## Assumptions and limitations

- Confirmed against the live bundle: `nav-home`, `nav-sign-in`, `nav-contact`, `nav-cart`, `cart-quantity`, `nav-categories`, and the listed `nav-admin-*` selectors.
- Confirmed on the live UI: login form exposes `email`, `password`, and `login-submit` `data-test` attributes; contact form exposes `first-name`, `last-name`, `email`, `subject`, `message`, and `contact-submit` attributes.
- The product route `/product/{id}` and the `add-to-cart` `data-test` attribute were confirmed on the live UI. Product detail tests choose an ID from the live API collection so they do not depend on a fixed product name or database record.
- The live Swagger spec confirms `POST /users/login`, `GET /users/me`, `GET /products`, `GET /categories`, `GET /categories/tree`, `GET /brands`, and `POST /messages`. The live `POST /messages` response is a created-message record although the Swagger response schema currently describes a success flag; the test asserts the observed record fields. Invalid-login and validation status codes can still vary if the API changes.
- The public demo may rate-limit requests, change credentials, or contain temporary data inconsistencies. No tests assert fixed products, counts, or IDs.
- Contact tests submit real messages to the demo service. Run them only against the public practice environment, not a production contact system.
- `npm audit` currently reports 2 high and 3 moderate issues in the Cypress development-tool dependency tree. The available Cypress fix requires Node 22+, so Cypress 14 is retained to preserve the requested Node 18+ compatibility; `npm audit --omit=dev` reports no production vulnerabilities.
