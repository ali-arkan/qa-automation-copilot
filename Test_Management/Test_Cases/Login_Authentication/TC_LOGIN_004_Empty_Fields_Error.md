# Test Case: TC_LOGIN_004

## Error Message for Empty Required Fields

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_004 |
| **Module** | Login & Authentication |
| **Feature** | Field Validation |
| **Priority** | High |
| **Test Type** | Negative |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the system displays an error message when required fields are left empty during login.

## Preconditions
- Application is accessible
- User is on the login page

## Test Data
| Scenario | Email | Password |
|----------|-------|----------|
| Empty Email | (empty) | Test@1234 |
| Empty Password | john.doe@example.com | (empty) |
| Both Empty | (empty) | (empty) |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the login page | Login form is displayed |
| 2 | Leave Email field empty | Email field is empty |
| 3 | Enter a valid Password | Password field accepts the input |
| 4 | Click on "Login" button | Validation is triggered |
| 5 | Observe the error message | Error message for empty email is displayed |
| 6 | Enter a valid Email | Email field accepts the input |
| 7 | Clear Password field (leave empty) | Password field is empty |
| 8 | Click on "Login" button | Validation is triggered |
| 9 | Observe the error message | Error message for empty password is displayed |
| 10 | Clear both Email and Password fields | Both fields are empty |
| 11 | Click on "Login" button | Validation is triggered |
| 12 | Observe the error messages | Error messages for both fields are displayed |

---

## Expected Results
- System displays appropriate error messages for empty fields
- Error messages are clear and specific (e.g., "Email is required", "Password is required")
- Form submission is prevented until required fields are filled
- User remains on the login page
- Visual indicators (red border, icons) highlight the empty fields

## Postconditions
- No login attempt is made to the server for client-side validation
- User can correct the errors and retry

---

## Notes
- Validation should occur both on client-side (immediate feedback) and server-side (security)
- Error messages should be displayed inline near the respective fields
