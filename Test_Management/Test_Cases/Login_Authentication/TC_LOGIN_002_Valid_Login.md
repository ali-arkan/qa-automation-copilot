# Test Case: TC_LOGIN_002

## User Login with Valid Credentials

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_002 |
| **Module** | Login & Authentication |
| **Feature** | User Login |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that a user can successfully log in using valid credentials (email and password).

## Preconditions
- Application is accessible
- User has a registered account
- User is on the login page

## Test Data
| Field | Value |
|-------|-------|
| Email | john.doe@example.com |
| Password | Test@1234 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the application URL | Application home page is displayed |
| 2 | Click on "Login" or "Sign In" button | Login form is displayed |
| 3 | Enter registered Email address | Email field accepts the input |
| 4 | Enter correct Password | Password field accepts the input (masked) |
| 5 | Click on "Login" or "Submit" button | Login request is processed |

---

## Expected Results
- User is authenticated successfully
- User is redirected to the dashboard/home page
- User session is created
- User name or welcome message is displayed
- User can access authenticated features

## Postconditions
- User session is active
- User is logged into the system

---

## Notes
- Login should work with both lowercase and uppercase email variations
- Session token should be generated and stored securely
