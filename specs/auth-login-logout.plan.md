# Login and Logout Test Plan

## Application Overview

A short set of smoke tests for login and logout in the Cypress Real World App (http://localhost:3000).

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with valid credentials

**File:** `tests/auth-login-valid.spec.ts`

**Steps:**
  1. Open `/signin`; enter `Heath93` in the username field and `s3cret` in the password field; click the sign-in button.
    - expect: The browser navigates to the home page.
    - expect: The side panel displays the username `@Heath93`.
  2. Return to `/signin` through the address bar while remaining in the same session.
    - expect: The user does not see the sign-in form without reauthentication, or the app redirects to the home page.

#### 1.2. Failed login with invalid credentials

**File:** `tests/auth-login-invalid.spec.ts`

**Steps:**
  1. Open `/signin`; enter `Heath93` and an invalid password; click the sign-in button.
    - expect: The user remains on the sign-in page.
    - expect: An authentication error message is displayed.
    - expect: The username is not displayed in the side panel.

#### 1.3. Logout

**File:** `tests/auth-logout.spec.ts`

**Steps:**
  1. Log in with the valid credentials from the seed test; click the `Logout` button in the side panel.
    - expect: The browser navigates to `/signin`.
    - expect: The sign-in form with username and password fields is available again.
    - expect: After returning to the home page, the user is redirected to `/signin`.
