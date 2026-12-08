# Enterprise Playwright TypeScript Framework

This repository provides a scalable Playwright Test framework for UI, API, and UI/API integration automation.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- Network access to the Playwright browser download service

## Installation

```powershell
npm install
npx playwright install
npx playwright install-deps
```

macOS and Linux also use the same npm and npx commands.

## Architecture

- `config/`: Playwright and environment configuration
- `src/pages/`: Page Object Model classes
- `src/locators/`: Locator-only classes
- `src/api/`: API clients, models, services, and validators
- `src/fixtures/`: Strongly typed Playwright fixtures
- `src/utils/`: Logging, waiting, files, assertions, screenshots, dates, and test data
- `src/helpers/`: Cross-cutting browser, navigation, authentication, and data helpers
- `tests/ui/`: Browser tests
- `tests/api/`: API contract tests
- `tests/integration/`: Cross-layer workflows
- `test-data/`: Static test data
- `schemas/`: JSON schemas

## Environment Configuration

Copy `.env.example` to `.env` and provide real values:

```powershell
Copy-Item .env.example .env
```

Required base configuration:

- `TEST_ENV`: `dev`, `qa`, or `staging`
- `BASE_URL`: target web application URL
- `API_BASE_URL`: target REST API URL
- `TEST_USERNAME`, `TEST_PASSWORD`: application credentials
- `API_TOKEN`: optional bearer token
- `TEST_APP_CONFIGURED=true`: enables UI and integration suites
- `TEST_API_CONFIGURED=true`: enables API and integration suites

Environment files in `config/environments/` supply defaults. `.env` overrides environment files. Never commit `.env` or real credentials.

## Placeholder Contracts

The supplied UI locators represent an example login application. Update the locators and page methods for the real application before setting `TEST_APP_CONFIGURED=true`.

The supplied API tests expect REST endpoints:

- `GET /users`
- `GET /users/{id}`
- `POST /users`
- `PUT /users/{id}`
- `PATCH /users/{id}`
- `DELETE /users/{id}`
- `POST /auth/login`

Update endpoints, payload models, response models, and JSON schemas to match the real API contract before setting `TEST_API_CONFIGURED=true`.

## NPM Commands

```text
npm run test              # All tests
npm run test:ui           # UI tests
npm run test:api          # API tests
npm run test:integration  # Integration tests
npm run test:headed       # Headed browser execution
npm run test:debug        # Playwright debug mode
npm run test:chromium     # Chromium project
npm run test:firefox      # Firefox project
npm run test:webkit       # WebKit project
npm run test:smoke        # Tests tagged @smoke
npm run test:regression   # Tests tagged @regression
npm run report            # Open HTML report
npm run lint              # ESLint
npm run format            # Format source files
npm run format:check      # Verify formatting
npm run typecheck         # Strict TypeScript validation
```

Playwright can also be used directly:

```powershell
npx playwright test tests/ui/login.spec.ts --project=chromium
npx playwright test tests/api/users.api.spec.ts --project=chromium
```

## Reports and Debugging

- HTML reports are written to `reports/html`
- Allure output is written to `reports/allure`
- Screenshots and videos are retained in `test-results`
- Use `npm run test:debug` or `npx playwright test --debug`
- Use `npx playwright test --headed --workers=1` for isolated browser debugging

Generate Allure HTML when Allure tooling is configured:

```powershell
npx allure generate reports/allure --clean -o reports/allure-html
npx allure open reports/allure-html
```

## Adding a Page Object

1. Create a locator class under `src/locators`
2. Create a page class under `src/pages`
3. Inject `Page` through the page class constructor
4. Add the page object as a typed fixture in `src/fixtures/test.fixture.ts`
5. Use Playwright role, label, placeholder, text, or stable locator strategies

## Adding an API Service

1. Add request and response types under `src/api/models`
2. Add endpoint constants in `src/constants/Endpoints.ts`
3. Implement business operations in `src/api/services`
4. Reuse `ApiClient`; do not duplicate transport logic
5. Register the service in `src/fixtures/api.fixture.ts`

## Coding Standards

- Strict TypeScript
- SOLID and separation of concerns
- Separate selectors from page behavior
- Typed fixtures and models
- No secrets in source or logs
- No fixed sleeps
- Independent tests with cleanup
- AAA structure
- Structured Winston logging with sensitive-data masking

## CI/CD

In CI, set `TEST_ENV`, `BASE_URL`, `API_BASE_URL`, credentials from secret variables, and configuration flags. Install browsers and run:

```text
npm ci
npm run typecheck
npm run lint
npx playwright install --with-deps
npm run test
npm run report
```
