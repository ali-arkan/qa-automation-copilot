# Test Case: TC_CHECKOUT_004

## Apply Valid Coupon at Checkout

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_004 |
| **Module** | Checkout & Payment |
| **Feature** | Coupon Application |
| **Priority** | Medium |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can apply a valid coupon or discount code at checkout.

## Preconditions
- Application is accessible
- User is on the checkout page
- Valid coupon codes exist in the system
- Cart total meets coupon requirements

## Test Data
| Coupon Code | Discount Type | Value | Minimum Order | Expected Discount |
|-------------|---------------|-------|---------------|-------------------|
| SAVE10 | Percentage | 10% | $20 | $5.10 (on $51 order) |
| FLAT5 | Fixed | $5 | $15 | $5.00 |
| FREESHIP | Delivery | 100% | $30 | Delivery fee waived |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the checkout page | Checkout page is displayed |
| 2 | Note the current order total | Original total recorded (e.g., $51.00) |
| 3 | Locate the coupon/promo code field | Coupon field is visible |
| 4 | Enter a valid coupon code (SAVE10) | Code is entered |
| 5 | Click "Apply" button | Coupon validation triggered |
| 6 | Verify success message | "Coupon applied" message shown |
| 7 | Verify discount appears in summary | Discount line item visible (-$5.10) |
| 8 | Verify total is updated | New total = $51.00 - $5.10 = $45.90 |
| 9 | Verify coupon is shown as applied | Applied coupon visible with remove option |
| 10 | Complete the checkout process | Discount reflected in final order |
| 11 | Verify order confirmation shows discount | Confirmation includes discount details |

---

## Expected Results
- Coupon field is easily accessible
- Valid coupon code is accepted
- Success message confirms application
- Discount amount is calculated correctly
- Order summary updates with discount line
- Total recalculates immediately
- Applied coupon is visible
- Discount persists through checkout
- Order confirmation shows discount applied

## Postconditions
- Order is placed with discount
- Coupon usage is recorded

---

## Notes
- Validate coupon eligibility in real-time
- Handle coupons with specific item requirements
- Show savings amount prominently
- Consider "available coupons" display
