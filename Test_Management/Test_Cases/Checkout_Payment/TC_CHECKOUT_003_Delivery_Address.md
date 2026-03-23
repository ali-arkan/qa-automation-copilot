# Test Case: TC_CHECKOUT_003

## Enter or Select Delivery Address

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_003 |
| **Module** | Checkout & Payment |
| **Feature** | Delivery Address |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can enter or select a delivery address during checkout.

## Preconditions
- Application is accessible
- User is logged in
- User is on the checkout page
- User may have saved addresses

## Test Data
| Field | Value |
|-------|-------|
| Full Name | John Doe |
| Phone Number | +1-555-123-4567 |
| Address Line 1 | 123 Main Street |
| Address Line 2 | Apt 4B |
| City | New York |
| State | NY |
| ZIP Code | 10001 |
| Country | United States |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the checkout page | Checkout page is displayed |
| 2 | Locate the delivery address section | Address section is visible |
| 3 | Check if saved addresses exist | Saved addresses displayed (if any) |
| 4 | Select a saved address (if available) | Address is selected |
| 5 | Verify selected address is shown | Address details displayed |
| 6 | Click "Add New Address" | New address form opens |
| 7 | Enter Full Name | Field accepts input |
| 8 | Enter Phone Number | Field accepts and validates input |
| 9 | Enter Address Line 1 | Field accepts input |
| 10 | Enter Address Line 2 (optional) | Field accepts input |
| 11 | Enter City | Field accepts input |
| 12 | Select State | Dropdown selection works |
| 13 | Enter ZIP Code | Field validates ZIP format |
| 14 | Select Country | Country is selected |
| 15 | Click "Save Address" or "Use This Address" | Address is saved/selected |
| 16 | Verify address appears in checkout | Selected address displayed |

---

## Expected Results
- Address section is clearly visible
- Saved addresses are listed for selection
- New address form has all required fields
- Form validation works for all fields
- Phone number validates format
- ZIP code validates format
- Required fields are marked
- Address is saved successfully
- Selected address is shown in checkout
- Option to edit selected address exists

## Postconditions
- Delivery address is set for the order
- Address may be saved to user profile

---

## Notes
- Consider address autocomplete integration
- Validate delivery area coverage
- Show delivery fee based on address
- Support multiple address types (Home, Office)
- Handle international address formats
