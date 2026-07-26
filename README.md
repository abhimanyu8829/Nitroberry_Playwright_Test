# NitroBerry Playwright Tests

This repository contains the current NitroBerry Playwright automation for the Cockpit portal and a separate CRM test suite.

## What’s in this repository

- `playwright.config.ts` — root Playwright config for the Cockpit test suite.
- `package.json` — root package setup and Playwright dev dependency.
- `tests/` — Cockpit end-to-end tests for NitroBerry admin features.
- `CRM_tests/` — separate CRM test suite with its own Playwright config and dependencies.
- `.gitignore` — excludes generated folders like `node_modules`, Playwright reports, and test artifacts.

## Quick Setup

1. Pull the latest repo:

```bash
git pull
```

2. Install the root dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

## Test counts

- Root Cockpit test cases: `63`
- CRM test cases: `16`
- Total test cases in this repository: `79`

## Run tests

### Run the Cockpit suite

From the repository root:

```bash
npx playwright test
```

3. Install Playwright browsers:

```bash
npx playwright install
```

4. Run the Cockpit test suite:

```bash
npx playwright test
```

### Run just the login setup step

```bash
npx playwright test --project=setup
```

### Run a single spec file

```bash
npx playwright test tests/dashboard.spec.ts
```

### Run the CRM suite

```bash
cd CRM_tests
npm install
npx playwright install
npx playwright test
```

## Current Repository Structure

```text
README.md
.gitignore
package.json
package-lock.json
playwright.config.ts
/tests/
  auth/login.setup.ts
  auth/storageState.json
  audit-analytics.spec.ts
  company.spec.ts
  dashboard.spec.ts
  department.spec.ts
  example.spec.ts
  navigation.spec.ts
  roles.spec.ts
  user.spec.ts
  files.zip
/CRM_tests/
  package.json
  package-lock.json
  playwright.config.ts
  tests/
    auth/login.setup.ts
    auth/storageState.json
    accounts.spec.ts
    contacts.spec.ts
    deals.spec.ts
    leads.spec.ts
```

## How this repo is wired

- The root `playwright.config.ts` defines two projects: `setup` and `chromium`.
- `setup` runs `tests/auth/login.setup.ts` to log in and create `tests/auth/storageState.json`.
- The `chromium` project uses that stored login state for all other root tests.
- The CRM tests in `CRM_tests/` are separate and also use a login setup step.

## What each root test file covers

### `tests/auth/login.setup.ts`
- Logs into the Cockpit portal at `https://app.nitroberry.com/login?callbackUrl=https://cockpit.nitroberry.com/dashboard`.
- Uses the configured login credentials and saves the authenticated browser state.

### `tests/dashboard.spec.ts`
- Verifies the Cockpit dashboard loads.
- Checks dashboard widgets and summary cards for:
  - total users
  - active/inactive counts
  - organisation structure
  - departments and job titles
  - groups and roles
  - holidays and shift summaries
  - office locations
  - user avatar/top bar visibility

### `tests/navigation.spec.ts`
- Verifies sidebar links navigate correctly to key Cockpit pages:
  - Dashboard
  - Company
  - Facility
  - Subscription
  - User
  - Group
  - Job Title
  - Department
  - Roles & Permissions
  - Storage
  - Support
  - Announcements
  - Audit Log
  - Usage Analytics
  - My Permissions

### `tests/company.spec.ts`
- Verifies the Company page loads and shows company details.
- Verifies the Facility page loads and shows site/facility content.
- Verifies the Subscription page loads and shows plan/subscription information.

### `tests/audit-analytics.spec.ts`
- Verifies the Storage page loads.
- Verifies the Support page loads.
- Verifies the Announcements page loads and shows content or an empty state.
- Verifies the Audit Log page loads and displays entries and filters.
- Verifies the Usage Analytics page loads and shows charts or metric cards.

### `tests/department.spec.ts`
- Verifies the Job Title page loads and displays the job title list.
- Verifies the Job Title page has a create/add button.
- Verifies the Department page loads and displays the department list.
- Verifies the Department page has a create/add button.

### `tests/roles.spec.ts`
- Verifies the Roles & Permissions page loads and displays roles.
- Verifies the Roles page includes a create/add button.
- Verifies clicking a role opens details or selects a row.
- Verifies the My Permissions page loads and shows permission details.

### `tests/user.spec.ts`
- Verifies the User page loads and displays a user list or table.
- Verifies the User page has an add/invite user button.
- Verifies the Group page loads and displays a group list or an empty state.
- Verifies the Group page has a create/add button.

### `tests/example.spec.ts`
- A sample Playwright smoke test that verifies Playwright itself is working.
- Navigates to `https://playwright.dev/` and checks title and install link behavior.

## CRM test suite coverage

### `CRM_tests/tests/auth/login.setup.ts`
- Logs into the CRM portal at `https://app.nitroberry.com/login?callbackUrl=https://crm.nitroberry.com/dashboard`.
- Saves authenticated storage state to `CRM_tests/tests/auth/storageState.json`.

### `CRM_tests/tests/accounts.spec.ts`
- Covers the CRM Accounts page and basic account UI flow.

### `CRM_tests/tests/contacts.spec.ts`
- Covers the CRM Contacts page and contact entry fields.

### `CRM_tests/tests/deals.spec.ts`
- Covers the CRM Deals page and listing behavior.

### `CRM_tests/tests/leads.spec.ts`
- Covers the CRM Leads page and lead entry fields.

## Notes

- There is no `test` script in the root `package.json`; use `npx playwright test`.
- If login state becomes invalid, rerun `npx playwright test --project=setup`.
- The `.gitignore` already excludes `node_modules`, Playwright reports, and test artifacts.
- Keep `tests/auth/storageState.json` under version control only if you want stable test credentials in this repo.
