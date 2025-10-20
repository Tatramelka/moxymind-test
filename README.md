# Moxymind – FE & API Cypress Tests

Automated test suite for both **Frontend (SauceDemo)** and **API (Reqres)** built with Cypress.  
The project demonstrates skills in web UI testing, REST API validation, and Cypress best practices.

---

## Requirements

- **Node.js** 18+ (recommended LTS version)
- **NPM** 9+ (or a compatible version bundled with Node LTS)

---

## Installation

```bash
npm ci
```

---

### Run all tests (headless)

```bash
npm test
```

### Open Cypress Test Runner (GUI)

```bash
npm run cy:open
```

### Run only FE tests (SauceDemo)

```bash
npm run cy:run:fe
```

### Run only API tests (Reqres)

```bash
npm run cy:run:api
```

### Run with company proxy (office network)

```bash
npm run cy:proxy
```

### Run without proxy (home network)

```bash
npm run cy:no_proxy
```

---

## Project Structure

```
cypress/
│
├── e2e/
│   ├── api/                     # API tests (Reqres)
│   │   ├── get_list_users.cy.js
│   │   └── post_create_user.cy.js
│   │
│   ├── sauce-demo/              # FE tests (SauceDemo)
│   │   ├── sauce_demo_login_test.cy.js
│   │   ├── sauce_demo_add_remove_test.cy.js
│   │   └── sauce_demo_e2e.cy.js
│
├── PO/                          # Page Object classes for FE tests
├── env/                         # Environment configs
└── fixtures/                    # Static or test data files
```

---

## Libraries Used

- [Cypress](https://www.cypress.io/) – test automation framework
- [@faker-js/faker](https://fakerjs.dev/) – fake test data generator
- [chai-json-schema](https://www.chaijs.com/plugins/chai-json-schema/) – response schema validation
- [cypress-xpath](https://www.npmjs.com/package/cypress-xpath) – XPath selector support

---

## Test Overview

### Frontend (SauceDemo)

- **Login Test:** Validates successful login using provided credentials.
- **Add/Remove Item Test:** Verifies adding and removing items from the cart.
- **End-to-End Checkout Test:** Covers the entire purchase flow – login → add to cart → checkout → order completion.

### API (Reqres)

- **GET – List Users:** Validates user list response, total count consistency, and user data integrity.
- **POST – Create User:** Validates user creation with dynamic data, response schema, and creation timestamp.

---

## Run Locally

After cloning the repository, simply run:

```bash
npm ci && npm test
```

All tests will execute automatically.  
No extra configuration is needed.

---
