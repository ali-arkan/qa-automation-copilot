# Test Case: TC_LOGIN_008

## User Logout and Session Termination

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_LOGIN_008 |
| **Module** | Login & Authentication |
| **Feature** | Logout |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that a user can log out and the session is properly terminated.

## Preconditions
- Application is accessible
- User has a registered account
- User is currently logged into the application

## Test Data
| Field | Value |
|-------|-------|
| Email | john.doe@example.com |
| Password | Test@1234 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Login to the application with valid credentials | User is logged in successfully |
| 2 | Navigate to the user profile or menu area | Profile/menu is accessible |
| 3 | Locate and click on "Logout" option | Logout is initiated |
| 4 | Observe the system behavior | User is logged out |
| 5 | Verify redirect to appropriate page | Login or home page is displayed |
| 6 | Click browser back button | Back navigation is attempted |
| 7 | Observe if authenticated pages are accessible | Access is denied |
| 8 | Try to access an authenticated URL directly | URL access is attempted |
| 9 | Observe the system behavior | User is redirected to login |

---

## Expected Results
- User is logged out successfully
- Session is completely terminated on the server
- Success message may be displayed (e.g., "You have been logged out")
- User is redirected to the login page or home page
- Authenticated pages are not accessible after logout
- Browser back button does not restore the session
- Direct URL access to authenticated pages redirects to login
- Session cookies are cleared or invalidated

## Postconditions
- User session is terminated
- All session data is cleared
- User must login again to access authenticated features

---

## Notes
- Logout should work from any page in the application
- Consider implementing "Logout from all devices" feature
- Session should be invalidated server-side, not just client-side
- Cached pages should not be accessible after logout
