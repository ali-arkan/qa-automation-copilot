# Test Case: TC_CHECKOUT_009

## Order Confirmation via Email or SMS

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CHECKOUT_009 |
| **Module** | Checkout & Payment |
| **Feature** | Order Confirmation Notification |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | Manual / Partially Automated |

---

## Description
Verify that the user receives an order confirmation via email or SMS after successful payment.

## Preconditions
- Application is accessible
- User has a registered account with valid email/phone
- Order has been placed successfully
- Email/SMS services are configured

## Test Data
| Field | Value |
|-------|-------|
| User Email | john.doe@example.com |
| User Phone | +1-555-123-4567 |
| Order ID | ORD-2026-001234 |
| Order Total | $60.04 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Complete a successful order | Order confirmation page displayed |
| 2 | Note the order number | Order ID recorded (ORD-2026-001234) |
| 3 | Check registered email inbox | Email client opened |
| 4 | Locate order confirmation email | Email received within 5 minutes |
| 5 | Verify email sender | From recognized business email |
| 6 | Verify email subject | Contains "Order Confirmation" and order ID |
| 7 | Verify email body content | Order details included |
| 8 | Verify order ID in email | Matches confirmation page |
| 9 | Verify items listed in email | All ordered items shown |
| 10 | Verify total amount in email | Matches order total |
| 11 | Verify delivery address in email | Correct address shown |
| 12 | Check for SMS confirmation | SMS received on phone |
| 13 | Verify SMS content | Order ID and key details included |
| 14 | Verify links in email work | Track order link functions |

---

## Expected Results
- Confirmation email sent within 2-5 minutes
- Email arrives in inbox (not spam)
- Email subject is clear and includes order ID
- Email body contains:
  - Order number
  - Order date/time
  - Itemized list with prices
  - Total amount paid
  - Payment method used
  - Delivery address
  - Estimated delivery time
  - Track order link
  - Support contact information
- SMS confirmation (if enabled):
  - Order ID
  - Total amount
  - Estimated delivery
- Email is mobile-responsive
- All links in email are functional

## Postconditions
- User has confirmation record
- Order can be tracked via provided link

---

## Notes
- Test email deliverability across providers (Gmail, Outlook, Yahoo)
- Check spam/junk folder handling
- Verify email renders correctly in different clients
- Test SMS delivery timing
- Consider WhatsApp notification as alternative
- Ensure unsubscribe option for marketing (not transactional)
