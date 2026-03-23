# Test Case: TC_CART_004

## Cart Total Price Calculation

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_004 |
| **Module** | Cart Management |
| **Feature** | Price Calculation |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the cart shows correct total price based on items and quantities.

## Preconditions
- Application is accessible
- User has items in the cart
- Item prices are known

## Test Data
| Item Name | Quantity | Unit Price | Expected Subtotal |
|-----------|----------|------------|-------------------|
| Grilled Chicken Burger | 2 | $12.99 | $25.98 |
| Margherita Pizza | 1 | $15.99 | $15.99 |
| Caesar Salad | 3 | $8.99 | $26.97 |
| **Expected Total** | | | **$68.94** |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page is displayed |
| 2 | Verify first item's subtotal | Subtotal = 2 × $12.99 = $25.98 |
| 3 | Verify second item's subtotal | Subtotal = 1 × $15.99 = $15.99 |
| 4 | Verify third item's subtotal | Subtotal = 3 × $8.99 = $26.97 |
| 5 | Verify cart subtotal | Sum of all item subtotals = $68.94 |
| 6 | Increase quantity of an item | Quantity is increased |
| 7 | Verify subtotal updates correctly | New subtotal calculated |
| 8 | Verify cart total updates | Total reflects change |
| 9 | Decrease quantity of an item | Quantity is decreased |
| 10 | Verify all calculations update | Calculations are correct |
| 11 | Remove an item | Item is removed |
| 12 | Verify total recalculates | Total reflects removal |

---

## Expected Results
- Each item shows correct unit price
- Item subtotal = Unit Price × Quantity
- Cart subtotal = Sum of all item subtotals
- All calculations are mathematically accurate
- Currency formatting is consistent
- Decimal places are handled correctly (2 decimal places)
- Real-time updates on quantity changes
- No rounding errors occur

## Postconditions
- Cart displays accurate pricing
- User can proceed with confidence

---

## Notes
- Test with various price combinations
- Verify handling of prices with different decimal values
- Consider tax calculations if applicable
- Test with discounts/coupons applied
- Verify calculations on both client and server side
