# Test Case: TC_CHECKOUT_008

## Payment Failure Error Handling

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_008 |
| **Module** | Checkout & Payment |
| **Feature** | Payment Failure |
| **Priority** | High |
| **Test Type** | Negative |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the system displays an appropriate error message when payment fails.

## Preconditions
- Application is accessible
- User is on the checkout page
- Checkout form is complete
- Test credentials for failed payment scenarios available

## Test Data
| Scenario | Test Card/UPI | Expected Error |
|----------|---------------|----------------|
| Declined Card | 4000 0000 0000 0002 | "Card declined" |
| Insufficient Funds | 4000 0000 0000 9995 | "Insufficient funds" |
| Invalid Card | 4000 0000 0000 0069 | "Card expired" |
| Network Error | Simulated timeout | "Payment failed. Please try again" |
| Invalid UPI | invalid@upi | "UPI payment failed" |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Complete all checkout steps | Checkout form is complete |
| 2 | Select Credit Card payment | Payment method selected |
| 3 | Enter a test decline card number | Card details entered |
| 4 | Click "Place Order" | Payment is attempted |
| 5 | Wait for payment processing | Processing indicator shown |
| 6 | Observe payment failure | Payment is declined |
| 7 | Verify error message displayed | Clear error message shown |
| 8 | Verify user remains on checkout | Not redirected away |
| 9 | Verify cart items are preserved | Items still in cart |
| 10 | Verify retry option available | Can attempt payment again |
| 11 | Try different payment method | Switch to UPI |
| 12 | Complete payment with valid details | Payment succeeds |
| 13 | Test insufficient funds scenario | Different error message |
| 14 | Test network timeout scenario | Timeout error handled |

---

## Expected Results
- Clear, user-friendly error message displayed
- Error specifies the issue (declined, insufficient funds, etc.)
- User remains on checkout page
- Cart items are not lost
- Order is not created for failed payment
- User can retry with same or different method
- Payment details can be corrected
- No duplicate charges occur
- Transaction is logged for debugging
- Support contact information may be shown

## Postconditions
- No order is created
- No charge is made
- User can retry checkout

---

## Notes
- Different error messages for different failure types
- Avoid exposing sensitive error details
- Implement idempotency for payment requests
- Log failed attempts for fraud detection
- Consider customer support escalation for repeated failures
