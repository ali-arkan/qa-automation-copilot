# Test Case: TC_LOGIN_003

## Error Message for Invalid Credentials

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_003 |
| **Module** | Login & Authentication |
| **Feature** | Login Error Handling |
| **Priority** | High |
| **Test Type** | Negative |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the system displays an appropriate error message for invalid or incorrect credentials.

## Preconditions
- Application is accessible
- User is on the login page

## Test Data
| Scenario | Email | Password |
|----------|-------|----------|
| Invalid Email | invalid@example.com | Test@1234 |
| Invalid Password | john.doe@example.com | WrongPass123 |
| Both Invalid | wrong@example.com | WrongPass123 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the login page | Login form is displayed |
| 2 | Enter invalid/unregistered Email address | Email field accepts the input |
| 3 | Enter any Password | Password field accepts the input |
| 4 | Click on "Login" button | Login attempt is processed |
| 5 | Observe the error message | Error message is displayed |
| 6 | Clear fields and enter valid Email | Email field accepts the input |
| 7 | Enter incorrect Password | Password field accepts the input |
| 8 | Click on "Login" button | Login attempt is processed |
| 9 | Observe the error message | Error message is displayed |

---

## Expected Results
- System displays an error message (e.g., "Invalid email or password")
- User remains on the login page
- User is not authenticated
- Error message does not reveal which field is incorrect (security best practice)
- Password field is cleared after failed attempt

## Postconditions
- No user session is created
- Failed login attempt may be logged for security monitoring

---

## Notes
- Error message should be generic to prevent username enumeration attacks
- System should not differentiate between invalid email and invalid password in the error message
