# Test Case: TC_CHECKOUT_007

## Successful Payment Processing and Confirmation

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_007 |
| **Module** | Checkout & Payment |
| **Feature** | Payment Processing |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the system processes payment and displays a confirmation on success.

## Preconditions
- Application is accessible
- User is on the checkout page
- Delivery address is entered
- Payment method is selected
- Valid payment credentials are available

## Test Data
| Payment Method | Test Credentials |
|----------------|------------------|
| UPI | test@upi |
| Credit Card | 4111 1111 1111 1111, 12/28, 123 |
| Order Total | $60.04 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Complete all checkout steps | Checkout form is complete |
| 2 | Verify order summary is correct | All details are accurate |
| 3 | Select payment method | Payment method is selected |
| 4 | Enter valid payment details | Payment fields completed |
| 5 | Click "Place Order" or "Pay Now" | Payment process initiated |
| 6 | Observe loading/processing indicator | Processing spinner shown |
| 7 | Wait for payment to complete | Payment processes successfully |
| 8 | Verify success page displayed | Order confirmation page shown |
| 9 | Verify order number is generated | Unique order ID displayed |
| 10 | Verify order details on confirmation | Items, total, address shown |
| 11 | Verify payment method shown | Payment method confirmed |
| 12 | Verify estimated delivery shown | Delivery estimate displayed |
| 13 | Verify "Continue Shopping" option | Navigation option available |

---

## Expected Results
- Payment processes without errors
- Clear processing indicator during payment
- Success page displays immediately after payment
- Unique order number is generated
- Order summary shows all details
- Payment confirmation message displayed
- Estimated delivery time shown
- Cart is cleared after successful order
- User can track order or continue shopping
- Page is printable for records

## Postconditions
- Order is created in the system
- Payment is recorded
- Inventory is updated
- User can access order history

---

## Notes
- Handle payment gateway timeout gracefully
- Prevent duplicate order submission
- Log transaction details for records
- Consider order tracking integration
