# Test Case: TC_CHECKOUT_005

## Reject Invalid or Expired Coupon Code

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_005 |
| **Module** | Checkout & Payment |
| **Feature** | Coupon Validation |
| **Priority** | Medium |
| **Test Type** | Negative |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the system rejects an invalid or expired coupon code with an appropriate error message.

## Preconditions
- Application is accessible
- User is on the checkout page
- Invalid/expired coupon codes exist for testing

## Test Data
| Coupon Code | Status | Expected Message |
|-------------|--------|------------------|
| INVALIDXYZ | Invalid | "Invalid coupon code" |
| EXPIRED01 | Expired | "This coupon has expired" |
| USED_ONCE | Already Used | "Coupon already used" |
| LOWORDER | Min Not Met | "Minimum order $50 required" |
| | Empty | "Please enter a coupon code" |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the checkout page | Checkout page is displayed |
| 2 | Note the current order total | Original total is recorded |
| 3 | Locate the coupon code field | Coupon field is visible |
| 4 | Enter an invalid coupon code (INVALIDXYZ) | Code is entered |
| 5 | Click "Apply" button | Validation is triggered |
| 6 | Verify error message | "Invalid coupon code" displayed |
| 7 | Verify order total unchanged | Total remains original amount |
| 8 | Clear the field and enter expired code | EXPIRED01 is entered |
| 9 | Click "Apply" button | Validation is triggered |
| 10 | Verify appropriate error message | "This coupon has expired" displayed |
| 11 | Verify no discount applied | Order total unchanged |
| 12 | Test with empty coupon field | Click Apply with empty field |
| 13 | Verify validation message | "Please enter a coupon code" shown |
| 14 | Test coupon with unmet minimum | Enter LOWORDER code |
| 15 | Verify minimum order message | Shows minimum requirement |

---

## Expected Results
- Invalid coupon shows clear error message
- Expired coupon shows expiration message
- Already-used coupon shows appropriate message
- Minimum order not met shows requirement
- Empty field shows validation message
- No discount is applied for rejected coupons
- Order total remains unchanged
- Error messages are user-friendly
- User can try another coupon

## Postconditions
- No invalid discount applied
- User informed of rejection reason

---

## Notes
- Error messages should be specific and helpful
- Suggest similar valid coupons if available
- Log invalid coupon attempts for analytics
- Consider rate limiting coupon attempts
