# Test Case: TC_LOGIN_005

## Account Lockout After 5 Failed Attempts

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_005 |
| **Module** | Login & Authentication |
| **Feature** | Account Security |
| **Priority** | High |
| **Test Type** | Security |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user account is locked after 5 consecutive failed login attempts.

## Preconditions
- Application is accessible
- User has a registered account with no previous lockouts
- User is on the login page
- Failed login attempt counter is at zero

## Test Data
| Field | Value |
|-------|-------|
| Email | john.doe@example.com |
| Incorrect Password | WrongPass1, WrongPass2, WrongPass3, WrongPass4, WrongPass5 |
| Correct Password | Test@1234 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the login page | Login form is displayed |
| 2 | Enter valid Email address | Email field accepts the input |
| 3 | Enter incorrect Password (Attempt 1) | Password field accepts the input |
| 4 | Click on "Login" button | Error message displayed, login fails |
| 5 | Enter incorrect Password (Attempt 2) | Password field accepts the input |
| 6 | Click on "Login" button | Error message displayed, login fails |
| 7 | Enter incorrect Password (Attempt 3) | Password field accepts the input |
| 8 | Click on "Login" button | Error message displayed, login fails |
| 9 | Enter incorrect Password (Attempt 4) | Password field accepts the input |
| 10 | Click on "Login" button | Error message displayed, warning may appear |
| 11 | Enter incorrect Password (Attempt 5) | Password field accepts the input |
| 12 | Click on "Login" button | Account is locked |
| 13 | Enter correct Password | Password field accepts the input |
| 14 | Click on "Login" button | Login is denied due to account lock |

---

## Expected Results
- After 5 consecutive failed attempts, the account is locked
- Lockout message is displayed (e.g., "Account locked. Please contact support or try again later")
- Even with correct credentials, login is denied while locked
- User may receive an email notification about the lockout
- Account lockout duration is enforced (e.g., 15-30 minutes)

## Postconditions
- User account is in locked state
- Account requires waiting period or admin intervention to unlock

---

## Notes
- Lockout counter should reset after successful login
- System should log all failed attempts for security auditing
- Consider implementing CAPTCHA after 3 failed attempts
- Lockout should be IP-independent (account-based lockout)
