# Test Case: TC_CHECKOUT_001

## Proceed to Checkout from Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_001 |
| **Module** | Checkout & Payment |
| **Feature** | Checkout Navigation |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can proceed to checkout from the cart.

## Preconditions
- Application is accessible
- User is logged in
- User has items in the cart
- User is on the cart page

## Test Data
| Cart Item | Quantity | Price |
|-----------|----------|-------|
| Grilled Chicken Burger | 2 | $12.99 |
| Margherita Pizza | 1 | $15.99 |
| Cart Total | | $41.97 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page with items is displayed |
| 2 | Verify cart has items | Items are visible in cart |
| 3 | Verify cart total is displayed | Total amount is shown |
| 4 | Locate "Proceed to Checkout" button | Button is visible and enabled |
| 5 | Click "Proceed to Checkout" button | Navigation to checkout initiated |
| 6 | Wait for checkout page to load | Checkout page is displayed |
| 7 | Verify checkout page elements | Address, payment sections visible |
| 8 | Verify order summary on checkout | Cart items and total displayed |
| 9 | Verify user can navigate back to cart | Back navigation works |

---

## Expected Results
- "Proceed to Checkout" button is clearly visible
- Button is enabled when cart has items
- Clicking button navigates to checkout page
- Checkout page loads with all sections
- Order summary shows correct items and total
- User session is maintained
- User can navigate back to cart if needed
- Checkout progress indicator is shown

## Postconditions
- User is on the checkout page
- Order details are ready for completion

---

## Notes
- Button should be disabled for empty cart
- Guest checkout vs logged-in checkout handling
- Validate cart items are still available before checkout
- Consider minimum order value requirements
