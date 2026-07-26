# NitroBerry Playwright Tests

This repository contains two related Playwright test suites:

- `tests/` — Cockpit application end-to-end tests for the NitroBerry cockpit admin portal.
- `CRM_tests/tests/` — CRM application sanity tests for the NitroBerry CRM product.

## Getting Started

### 1. Clone or update the repository

```bash
git pull
```

### 2. Install dependencies

At the repository root:

```bash
npm install
```

If you will run the CRM suite, also install dependencies in the CRM folder:

```bash
cd CRM_tests
npm install
cd ..
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Run tests

#### Run the Cockpit suite

From the repository root:

```bash
npx playwright test
```

This executes the `setup` project first, which logs in and generates `tests/auth/storageState.json`, then runs the browser tests using that storage state.

#### Run only the setup step

```bash
npx playwright test --project=setup
```

#### Run the CRM suite

```bash
cd CRM_tests
npx playwright test
```

## Repository Structure

```text
/README.md
/package.json
/playwright.config.ts
/tests/
  auth/login.setup.ts
  auth/storageState.json
  audit-analytics.spec.ts
  company.spec.ts
  dashboard.spec.ts
  department.spec.ts
  navigation.spec.ts
  roles.spec.ts
  user.spec.ts
  example.spec.ts
/CRM_tests/
  package.json
  playwright.config.ts
  tests/
    auth/login.setup.ts
    auth/storageState.json
    accounts.spec.ts
    contacts.spec.ts
    deals.spec.ts
    leads.spec.ts
```

## What Each Test File Covers

### `tests/auth/login.setup.ts`
- Logs into the Cockpit admin portal at `https://app.nitroberry.com/login?callbackUrl=https://cockpit.nitroberry.com/dashboard`.
- Uses valid admin credentials and saves browser storage state for later tests.

### `tests/dashboard.spec.ts`
- Verifies the Cockpit dashboard loads correctly.
- Confirms primary dashboard cards and status sections are visible:
  - TOTAL USERS
  - ORGANISATION STRUCTURE
  - Departments, Job Titles, Groups, Roles
  - Holidays, Company Shifts, Office Locations
  - User avatar/top bar presence

### `tests/navigation.spec.ts`
- Verifies the sidebar navigation links work for the main cockpit pages, including:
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
- Verifies the Company page loads and displays company details.
- Verifies the Facility page loads and the facility/site section is visible.
- Verifies the Subscription page loads and shows plan/subscription content.

### `tests/audit-analytics.spec.ts`
- Verifies the Storage page loads.
- Verifies the Support page loads.
- Verifies the Announcements page loads and shows either content or an empty state.
- Verifies the Audit Log page loads and displays entries or filtering controls.
- Verifies the Usage Analytics page loads and shows chart/metric content.

### `tests/department.spec.ts`
- Verifies the Job Title page loads, displays a list, and has a create button.
- Verifies the Department page loads, displays a list, and has a create button.

### `tests/roles.spec.ts`
- Verifies the Roles & Permissions page loads, displays roles, and has a create button.
- Verifies clicking a role opens a detail view or selects a role row.
- Verifies the My Permissions page loads and shows permissions content.

### `tests/user.spec.ts`
- Verifies the User page loads and displays a user list or table.
- Verifies the page has an add/invite user button.
- Verifies the Group page loads and displays either a group list or empty state.
- Verifies the page has a create group button.

### `tests/example.spec.ts`
- A sample Playwright smoke test against `https://playwright.dev/`.
- Useful as a quick sanity check that Playwright is installed and running.

## CRM Suite Coverage

### `CRM_tests/tests/auth/login.setup.ts`
- Logs into the CRM portal at `https://app.nitroberry.com/login?callbackUrl=https://crm.nitroberry.com/dashboard`.
- Uses CRM credentials and saves `CRM_tests/tests/auth/storageState.json`.

### `CRM_tests/tests/accounts.spec.ts`
- Covers CRM Accounts page navigation and basic account creation UI flow.

### `CRM_tests/tests/contacts.spec.ts`
- Covers CRM Contacts page navigation and contact creation form fields.

### `CRM_tests/tests/deals.spec.ts`
- Covers CRM Deals page navigation and deals listing.

### `CRM_tests/tests/leads.spec.ts`
- Covers CRM Leads page navigation and lead creation form fields.

## Notes

- The Playwright config uses a desktop Chrome browser profile and specific launch options to reduce anti-bot detection.
- If tests fail due to login state, rerun the setup project to refresh `storageState.json`.
- For a fresh machine, always run `npx playwright install` after `npm install`.
