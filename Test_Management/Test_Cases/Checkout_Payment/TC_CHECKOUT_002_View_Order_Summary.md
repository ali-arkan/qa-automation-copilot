# Test Case: TC_CHECKOUT_002

## View Order Summary with Item Details and Total

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_002 |
| **Module** | Checkout & Payment |
| **Feature** | Order Summary |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can view the order summary with item details and total price on the checkout page.

## Preconditions
- Application is accessible
- User is on the checkout page
- Cart contains items

## Test Data
| Item Name | Quantity | Unit Price | Subtotal |
|-----------|----------|------------|----------|
| Grilled Chicken Burger | 2 | $12.99 | $25.98 |
| Margherita Pizza | 1 | $15.99 | $15.99 |
| Caesar Salad | 1 | $8.99 | $8.99 |
| **Subtotal** | | | **$50.96** |
| Delivery Fee | | | $5.00 |
| Tax (8%) | | | $4.08 |
| **Total** | | | **$60.04** |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the checkout page | Checkout page is displayed |
| 2 | Locate the order summary section | Order summary is visible |
| 3 | Verify all cart items are listed | Each item from cart is shown |
| 4 | Verify item names are correct | Names match cart items |
| 5 | Verify quantities are correct | Quantities match cart |
| 6 | Verify unit prices are correct | Prices match item prices |
| 7 | Verify item subtotals are correct | Subtotal = Qty × Price |
| 8 | Verify cart subtotal | Sum of all item subtotals |
| 9 | Verify delivery fee (if applicable) | Delivery fee is shown |
| 10 | Verify tax calculation (if applicable) | Tax amount is correct |
| 11 | Verify final total | Total includes all charges |
| 12 | Verify discount (if applied) | Discount amount shown |

---

## Expected Results
- Order summary section is prominently displayed
- All cart items are listed with details
- Item names, quantities, and prices are accurate
- Subtotals are calculated correctly
- Additional charges (delivery, tax) are itemized
- Applied discounts are shown with negative value
- Final total is clearly highlighted
- Summary is readable and well-formatted
- Item images may be shown (optional)

## Postconditions
- User has full visibility of order details
- User can proceed with confidence

---

## Notes
- Allow editing cart from summary (link back to cart)
- Update summary if delivery address changes fee
- Show estimated delivery time if available
- Consider collapsible summary for mobile view
