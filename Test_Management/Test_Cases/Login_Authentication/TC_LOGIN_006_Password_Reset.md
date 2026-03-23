# Test Case: TC_LOGIN_006

## Password Reset via Email Link

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_006 |
| **Module** | Login & Authentication |
| **Feature** | Password Reset |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that a user can reset their password via a registered email link.

## Preconditions
- Application is accessible
- User has a registered account with a valid email
- User has access to their registered email inbox
- User is on the login page

## Test Data
| Field | Value |
|-------|-------|
| Registered Email | john.doe@example.com |
| New Password | NewTest@5678 |
| Confirm New Password | NewTest@5678 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the login page | Login form is displayed |
| 2 | Click on "Forgot Password" link | Password reset page/form is displayed |
| 3 | Enter registered Email address | Email field accepts the input |
| 4 | Click on "Send Reset Link" or "Submit" button | Reset request is processed |
| 5 | Verify confirmation message | Message displayed (e.g., "Reset link sent to your email") |
| 6 | Open the registered email inbox | Inbox is accessible |
| 7 | Locate and open the password reset email | Email contains reset link |
| 8 | Click on the reset link in the email | Password reset form is displayed |
| 9 | Enter New Password | Password field accepts the input |
| 10 | Enter Confirm New Password | Confirm password field accepts the input |
| 11 | Click on "Reset Password" or "Submit" button | Password is reset successfully |
| 12 | Navigate to login page | Login form is displayed |
| 13 | Login with new password | Login is successful |

---

## Expected Results
- Password reset email is sent within acceptable time (< 2 minutes)
- Reset link is valid and secure (contains unique token)
- User can set a new password meeting complexity requirements
- Old password no longer works after reset
- Success message is displayed after password reset
- User can login with the new password

## Postconditions
- User password is updated in the system
- Reset token is invalidated after use
- User can login with new credentials

---

## Notes
- Reset link should expire after a defined period (e.g., 24 hours)
- Reset link should be single-use only
- Password history check may prevent reusing recent passwords
- Email should be sent regardless of whether email exists (prevent enumeration)
