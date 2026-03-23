# Test Case: TC_CART_002

## Update Item Quantity in Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_002 |
| **Module** | Cart Management |
| **Feature** | Update Quantity |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can update item quantity in the cart.

## Preconditions
- Application is accessible
- User has items in the cart
- User is on the cart page

## Test Data
| Item Name | Initial Quantity | Updated Quantity | Unit Price |
|-----------|------------------|------------------|------------|
| Grilled Chicken Burger | 1 | 3 | $12.99 |
| Margherita Pizza | 2 | 1 | $15.99 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page with items is displayed |
| 2 | Locate an item in the cart | Item is visible with quantity controls |
| 3 | Note the current quantity | Quantity is displayed (e.g., 1) |
| 4 | Click the "+" button to increase quantity | Quantity increases by 1 |
| 5 | Verify the quantity updates | New quantity is displayed (e.g., 2) |
| 6 | Verify the item subtotal updates | Subtotal = Unit Price × Quantity |
| 7 | Click the "+" button again | Quantity increases to 3 |
| 8 | Verify cart total updates | Total reflects all item subtotals |
| 9 | Click the "-" button to decrease quantity | Quantity decreases by 1 |
| 10 | Verify the quantity and totals update | Values are recalculated |
| 11 | Enter quantity directly (if supported) | Quantity field accepts input |
| 12 | Verify changes are saved | Cart reflects the updates |

---

## Expected Results
- Quantity controls (+ / -) are functional
- Quantity updates immediately upon interaction
- Item subtotal recalculates correctly
- Cart total recalculates correctly
- Quantity cannot go below 1 (use remove for 0)
- Maximum quantity limit is enforced (if applicable)
- Changes persist on page refresh
- Direct quantity input (if available) validates properly

## Postconditions
- Cart reflects updated quantities
- Totals are accurate

---

## Notes
- Consider debouncing rapid clicks on quantity buttons
- Show loading indicator during server update
- Handle concurrent cart modifications
- Validate stock availability when increasing quantity
