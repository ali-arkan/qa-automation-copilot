# Test Case: TC_CHECKOUT_006

## Select Payment Method

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_006 |
| **Module** | Checkout & Payment |
| **Feature** | Payment Method Selection |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can select a payment method (UPI or Credit Card) during checkout.

## Preconditions
- Application is accessible
- User is on the checkout page
- Delivery address is entered
- Payment methods are configured

## Test Data
| Payment Method | Details Required |
|----------------|------------------|
| UPI | UPI ID |
| Credit Card | Card Number, Expiry, CVV, Name |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the checkout page | Checkout page is displayed |
| 2 | Complete delivery address section | Address is entered |
| 3 | Navigate to payment section | Payment options are displayed |
| 4 | Verify UPI option is available | UPI option visible |
| 5 | Verify Credit Card option is available | Credit Card option visible |
| 6 | Select UPI payment method | UPI is selected |
| 7 | Verify UPI input fields appear | UPI ID field is shown |
| 8 | Switch to Credit Card method | Credit Card is selected |
| 9 | Verify Credit Card fields appear | Card number, expiry, CVV fields shown |
| 10 | Verify UPI fields are hidden | Previous selection fields hidden |
| 11 | Switch back to UPI | UPI is selected again |
| 12 | Verify correct fields displayed | UPI fields shown |
| 13 | Verify selection is visually indicated | Selected method is highlighted |

---

## Expected Results
- All available payment methods are displayed
- Each method has a clear label and icon
- Radio buttons or tabs allow selection
- Selecting a method shows relevant input fields
- Only one method can be selected at a time
- Selected method is visually highlighted
- Method-specific fields are validated
- User can switch between methods freely
- Selection persists until changed

## Postconditions
- Payment method is selected
- User can proceed with payment

---

## Notes
- Consider saved payment methods for returning users
- Show security badges for payment options
- Handle disabled/unavailable payment methods
- Consider adding more payment options (PayPal, Wallet)
