# Defect Report: DEF-001

## Order Created and Cart Cleared on Payment Failure

| Field | Value |
|-------|-------|
| **Defect ID** | DEF-001 |
| **Title** | Order confirmation generated and cart emptied when payment fails |
| **Module** | Checkout & Payment |
| **Related Test Case** | TC_CHECKOUT_008_Payment_Failure |
| **Reported By** | QA Tester |
| **Reported Date** | March 23, 2026 |
| **Status** | Open |
| **Severity** | Critical |
| **Priority** | P1 - Urgent |

---

## Description

When a payment fails during checkout, the system incorrectly generates an order confirmation number and clears the cart. This results in data inconsistency where the user believes an order was placed, but no actual payment was processed.

---

## Steps to Reproduce

1. Navigate to the application and log in with valid credentials
2. Add one or more food items to the cart
3. Proceed to checkout
4. Enter valid delivery address details
5. Select a payment method (UPI or Credit Card)
6. Enter invalid payment details that will cause payment to fail
   - For Credit Card: Use test decline card number `4000 0000 0000 0002`
   - For UPI: Use invalid UPI ID
7. Click "Place Order" button
8. Observe the payment failure
9. Check the order confirmation and cart status

---

## Expected Result

- Payment failure error message should be displayed
- **No order confirmation number should be generated**
- **Cart should retain all items**
- User should remain on the checkout page
- User should be able to retry payment or modify payment details
- No order should be created in the system

---

## Actual Result

- Payment fails as expected
- ❌ **Order confirmation number IS generated** (e.g., ORD-2026-XXXXXX)
- ❌ **Cart is emptied/cleared**
- User sees order confirmation page instead of error page
- User loses their cart items
- Inconsistent system state (order created without successful payment)

---

## Severity: Critical

**Justification:**
- Data integrity issue: Orders created without payment
- Financial impact: Potential revenue loss
- User experience severely impacted: Cart items lost on failure
- Business logic violation: Core checkout flow is broken

---

## Priority: P1 - Urgent

**Justification:**
- Blocks critical payment functionality
- Affects all users attempting checkout
- Creates financial and data inconsistencies
- Must be fixed before production release

---

## Environment

| Component | Details |
|-----------|---------|
| Browser | Chrome 122, Firefox 123, Safari 17 |
| OS | macOS Sonoma |
| Application Version | 1.0.0 |
| Test Environment | QA / Staging |

---

## Attachments

- Screenshot: Order confirmation page shown after payment failure
- Screenshot: Empty cart after failed payment attempt

---

## Root Cause Analysis (Suggested)

The issue likely exists in the `handleCheckout()` function in `app.js`. The order confirmation logic executes regardless of payment status. The cart clearing and order ID generation should only occur after successful payment confirmation.

**Suggested Fix Location:** `DemoApp/public/app.js` - `handleCheckout()` function

---

## Notes

- This defect was discovered during execution of test case TC_CHECKOUT_008
- Reproducible 100% of the time
- Affects all payment methods (UPI and Credit Card)

---

*End of Defect Report*
