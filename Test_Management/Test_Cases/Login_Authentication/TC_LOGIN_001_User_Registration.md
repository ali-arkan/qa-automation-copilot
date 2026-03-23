# Test Case: TC_LOGIN_001

## User Registration with Valid Details

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_001 |
| **Module** | Login & Authentication |
| **Feature** | User Registration |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that a user can successfully register a new account with valid details.

## Preconditions
- Application is accessible
- User is on the registration page
- User does not have an existing account with the same email

## Test Data
| Field | Value |
|-------|-------|
| Full Name | John Doe |
| Email | john.doe@example.com |
| Password | Test@1234 |
| Confirm Password | Test@1234 |
| Phone Number | +1-555-123-4567 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the application URL | Application home page is displayed |
| 2 | Click on "Register" or "Sign Up" button | Registration form is displayed |
| 3 | Enter valid Full Name | Full Name field accepts the input |
| 4 | Enter valid Email address | Email field accepts the input |
| 5 | Enter valid Password meeting complexity requirements | Password field accepts the input |
| 6 | Enter same password in Confirm Password field | Confirm Password field accepts the input |
| 7 | Enter valid Phone Number | Phone Number field accepts the input |
| 8 | Click on "Register" or "Submit" button | Registration is successful |

---

## Expected Results
- User account is created successfully
- Success message is displayed (e.g., "Registration successful")
- User is redirected to login page or dashboard
- Confirmation email is sent to the registered email address

## Postconditions
- New user account exists in the system
- User can log in with the registered credentials

---

## Notes
- Password should meet minimum complexity requirements (uppercase, lowercase, number, special character)
- Email format validation should be enforced
- All mandatory fields should be validated
