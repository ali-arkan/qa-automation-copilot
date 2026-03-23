# Test Case: TC_CART_003

## Remove Items from Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_003 |
| **Module** | Cart Management |
| **Feature** | Remove from Cart |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can remove items from the cart.

## Preconditions
- Application is accessible
- User has multiple items in the cart
- User is on the cart page

## Test Data
| Item Name | Quantity | Unit Price |
|-----------|----------|------------|
| Grilled Chicken Burger | 2 | $12.99 |
| Margherita Pizza | 1 | $15.99 |
| Caesar Salad | 1 | $8.99 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page with items is displayed |
| 2 | Note the total number of items | Items count is recorded (e.g., 3 items) |
| 3 | Note the cart total | Total amount is recorded |
| 4 | Locate the remove button for an item | Remove/delete icon is visible |
| 5 | Click the remove button | Removal is initiated |
| 6 | Confirm removal (if confirmation required) | Confirmation dialog may appear |
| 7 | Verify item is removed from the cart | Item no longer appears in cart |
| 8 | Verify cart count decreases | Item count updates |
| 9 | Verify cart total recalculates | Total reflects removal |
| 10 | Remove another item | Second item is removed |
| 11 | Remove all remaining items | All items removed |
| 12 | Verify empty cart state | "Cart is empty" message displayed |

---

## Expected Results
- Remove button/icon is clearly visible for each item
- Confirmation may be requested before removal
- Item is immediately removed from the cart
- Cart item count decreases accordingly
- Cart total recalculates correctly
- Empty cart shows appropriate message and CTA
- "Continue Shopping" option is available
- Undo option may be available temporarily

## Postconditions
- Removed items are no longer in the cart
- Cart total is updated
- Empty cart shows appropriate state

---

## Notes
- Consider "Undo" functionality for accidental removals
- Save removed items to "Saved for Later" list
- Track removal for analytics purposes
- Handle removal gracefully if item becomes unavailable
