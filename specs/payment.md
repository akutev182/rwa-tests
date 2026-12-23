# Payment Test Plan

## Application Overview

A focused test plan for sending a payment in the Cypress Real World App at http://localhost:3000. Each scenario starts from a fresh browser state with the user authenticated by tests/seed.spec.ts. The payment form is opened from the New link, a recipient is selected, and the payment is submitted with the Pay button.

## Test Scenarios

### 1. Sending a Payment

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successfully send a payment to another user

**File:** `tests/payment-success.spec.ts`

**Steps:**
  1. Starting from the authenticated home page, open the New transaction form.
    - expect: The transaction form opens at /transaction/new and displays the recipient selection step.
  2. Select another user from the recipient list (for example, Kristian Bradtke).
    - expect: The selected recipient is displayed and the payment form becomes available.
  3. Enter a valid payment amount of $10.00 and a note such as "Test payment".
    - expect: The entered amount and note are displayed in the form.
    - expect: The Pay button is enabled.
  4. Click Pay once to submit the payment.
    - expect: A payment completion view is displayed for the selected recipient.
    - expect: The completion message confirms payment of $10.00 and includes the note.
    - expect: A transaction-submitted confirmation is displayed.

#### 1.2. Pay button is disabled when the amount is empty

**File:** `tests/payment-empty-amount.spec.ts`

**Steps:**
  1. Starting from the authenticated home page, open the New transaction form.
    - expect: The transaction form opens at /transaction/new and displays the recipient selection step.
  2. Select another user from the recipient list.
    - expect: The selected recipient is displayed and the payment form becomes available.
  3. Leave the Amount field empty.
    - expect: The Amount field remains empty.
    - expect: The Pay button is disabled and cannot submit the form.

#### 1.3. Account balance decreases after a payment

**File:** `tests/payment-balance.spec.ts`

**Steps:**
  1. Starting from the authenticated home page, record the displayed Account Balance.
    - expect: The starting balance is visible in the sidebar.
  2. Open the New transaction form, select another user, enter a valid amount of $10.00 and a note, then click Pay once.
    - expect: The payment is submitted successfully and the completion view confirms the $10.00 payment.
  3. Check the Account Balance displayed after the payment.
    - expect: The updated balance is lower than the recorded starting balance by exactly $10.00.
