# Test Case: TC_CART_006

## Complete Payment Using UPI

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_006 |
| **Module** | Cart Management |
| **Feature** | UPI Payment |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can complete payment using UPI payment method.

## Preconditions
- Application is accessible
- User has items in the cart
- User has proceeded to checkout
- UPI payment option is available
- Test UPI credentials are available

## Test Data
| Field | Value |
|-------|-------|
| UPI ID | test@upi |
| Cart Total | $68.94 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the cart page | Cart page is displayed |
| 2 | Click "Proceed to Checkout" | Checkout page is displayed |
| 3 | Complete delivery address | Address is entered |
| 4 | Navigate to payment section | Payment options displayed |
| 5 | Select "UPI" as payment method | UPI option is selected |
| 6 | Enter valid UPI ID | UPI ID field accepts input |
| 7 | Click "Pay Now" or "Place Order" | Payment initiation begins |
| 8 | Verify UPI app notification or QR code | Payment request sent |
| 9 | Complete payment in UPI app | Payment is processed |
| 10 | Wait for payment confirmation | Processing indicator shown |
| 11 | Verify success response | Payment success message displayed |
| 12 | Verify order confirmation | Order confirmation page shown |

---

## Expected Results
- UPI payment option is clearly visible
- UPI ID validation works correctly
- Payment request is sent to UPI system
- User receives payment notification in UPI app
- Successful payment redirects to confirmation
- Order details are displayed after success
- Order confirmation email/SMS is sent
- Cart is cleared after successful order

## Postconditions
- Order is placed successfully
- Payment is recorded in the system
- User receives confirmation

---

## Notes
- Handle UPI payment timeout scenarios
- Provide option to retry failed payments
- Support multiple UPI apps
- Consider QR code payment option
- Test with sandbox/test UPI credentials
