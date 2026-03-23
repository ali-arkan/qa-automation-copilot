# Test Case: TC_CART_005

## Apply Coupon Code in Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_005 |
| **Module** | Cart Management |
| **Feature** | Coupon Application |
| **Priority** | Medium |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can apply a valid coupon code to the cart.

## Preconditions
- Application is accessible
- User has items in the cart
- Valid coupon codes exist in the system
- User is on the cart page

## Test Data
| Coupon Code | Type | Value | Minimum Order |
|-------------|------|-------|---------------|
| SAVE10 | Percentage | 10% | $20 |
| FLAT5 | Fixed Amount | $5 | $15 |
| WELCOME20 | Percentage | 20% | $50 |
| EXPIRED01 | Expired | N/A | N/A |
| INVALIDXYZ | Invalid | N/A | N/A |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page with items is displayed |
| 2 | Note the current cart total | Original total is recorded (e.g., $68.94) |
| 3 | Locate the coupon code input field | Coupon field is visible |
| 4 | Enter a valid coupon code (SAVE10) | Code is entered |
| 5 | Click "Apply" button | Coupon validation is triggered |
| 6 | Verify success message | "Coupon applied successfully" displayed |
| 7 | Verify discount is applied | Discount amount shown (e.g., -$6.89) |
| 8 | Verify new total | Total = $68.94 - $6.89 = $62.05 |
| 9 | Verify coupon appears as applied | Applied coupon is visible |
| 10 | Try to apply another coupon | Second coupon attempt |
| 11 | Observe behavior | System handles multiple coupons appropriately |
| 12 | Remove the applied coupon | Coupon is removed |
| 13 | Verify original total restored | Total returns to $68.94 |

---

## Expected Results
- Coupon code field is easily accessible
- Valid coupon is applied successfully
- Success message confirms application
- Discount amount is clearly displayed
- Cart total is recalculated with discount
- Applied coupon is shown with remove option
- Multiple coupon policy is enforced
- Coupon can be removed easily
- Original pricing is restored on removal

## Postconditions
- Discount is applied to the order
- User can proceed to checkout with discount

---

## Notes
- Coupon validation should happen server-side
- Consider case-insensitivity for coupon codes
- Show coupon terms (minimum order, expiry) when applicable
- Track coupon usage for analytics
