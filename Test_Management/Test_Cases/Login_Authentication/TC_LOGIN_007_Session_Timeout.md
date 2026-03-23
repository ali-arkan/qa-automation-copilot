# Test Case: TC_LOGIN_007

## Session Expiry After Inactivity

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_007 |
| **Module** | Login & Authentication |
| **Feature** | Session Management |
| **Priority** | Medium |
| **Test Type** | Security |
| **Automation Status** | Manual |

---

## Description
Verify that the user session expires after a defined period of inactivity.

## Preconditions
- Application is accessible
- User has a registered account
- User is logged into the application
- Session timeout is configured (e.g., 15-30 minutes)

## Test Data
| Field | Value |
|-------|-------|
| Email | john.doe@example.com |
| Password | Test@1234 |
| Inactivity Period | As per system configuration (e.g., 15 minutes) |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Login to the application with valid credentials | User is logged in successfully |
| 2 | Navigate to any authenticated page | Page is displayed correctly |
| 3 | Note the current time | Time is recorded |
| 4 | Leave the application idle (no interactions) | No actions performed |
| 5 | Wait for the session timeout period to elapse | Timeout period passes |
| 6 | After timeout, attempt to interact with the application | Interaction is attempted |
| 7 | Observe the system behavior | Session expiry is detected |

---

## Expected Results
- After the inactivity period, the session is terminated
- User is redirected to the login page
- Session timeout message is displayed (e.g., "Session expired. Please login again")
- All authenticated features become inaccessible
- User must re-authenticate to continue
- Any unsaved data may trigger a warning before timeout

## Postconditions
- User session is terminated
- Session token is invalidated
- User is logged out of the system

---

## Notes
- Session timeout should be configurable by administrators
- Consider showing a warning before session expires (e.g., 2 minutes prior)
- Activity tracking should include all user interactions (clicks, typing, scrolling)
- Session should be extended on any user activity
