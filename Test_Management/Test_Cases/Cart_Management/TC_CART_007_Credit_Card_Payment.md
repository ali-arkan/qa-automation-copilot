# Test Case: TC_CART_007

## Complete Payment Using Credit Card

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_007 |
| **Module** | Cart Management |
| **Feature** | Credit Card Payment |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can complete payment using Credit Card payment method.

## Preconditions
- Application is accessible
- User has items in the cart
- User has proceeded to checkout
- Credit Card payment option is available
- Test credit card credentials are available

## Test Data
| Field | Value |
|-------|-------|
| Card Number | 4111 1111 1111 1111 (Test Visa) |
| Expiry Date | 12/28 |
| CVV | 123 |
| Cardholder Name | John Doe |
| Cart Total | $68.94 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page is displayed |
| 2 | Click "Proceed to Checkout" | Checkout page is displayed |
| 3 | Complete delivery address | Address is entered |
| 4 | Navigate to payment section | Payment options displayed |
| 5 | Select "Credit Card" as payment method | Credit Card option is selected |
| 6 | Enter Card Number | Card number field accepts input with formatting |
| 7 | Enter Expiry Date | Expiry date field accepts input (MM/YY) |
| 8 | Enter CVV | CVV field accepts input (masked) |
| 9 | Enter Cardholder Name | Name field accepts input |
| 10 | Click "Pay Now" or "Place Order" | Payment processing begins |
| 11 | Wait for payment processing | Loading indicator shown |
| 12 | Verify success response | Payment success message displayed |
| 13 | Verify order confirmation | Order confirmation page shown |

---

## Expected Results
- Credit Card payment option is clearly visible
- Card number field validates and formats input
- Card type is detected (Visa, MasterCard, etc.)
- Expiry date validation prevents past dates
- CVV field is masked for security
- Payment processes successfully with valid card
- 3D Secure authentication handled (if required)
- Success page shows order details
- Confirmation email/SMS is sent

## Postconditions
- Order is placed successfully
- Payment is recorded in the system
- Cart is cleared

---

## Notes
- Test with various card types (Visa, MasterCard, Amex)
- Test card validation (Luhn algorithm)
- Handle declined card scenarios
- Ensure PCI compliance for card handling
- Use test/sandbox card numbers only
