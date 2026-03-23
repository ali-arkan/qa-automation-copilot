# Test Case Coverage Metrics Report

**Report Date:** March 19, 2026  
**Project:** Food Ordering System  
**Prepared By:** Test Manager  

---

## Requirements Coverage Analysis

Based on the requirements in the Requirements folder and the test cases generated, here's the coverage analysis:

---

### Login & Authentication Module

| Req # | Requirement | Test Case(s) | Status |
|-------|-------------|--------------|--------|
| 1 | User can register a new account with valid details | TC_LOGIN_001 | ✅ Covered |
| 2 | User can log in using valid credentials (email and password) | TC_LOGIN_002 | ✅ Covered |
| 3 | System should display an error message for invalid or incorrect credentials | TC_LOGIN_003 | ✅ Covered |
| 4 | System should display an error message when required fields are left empty | TC_LOGIN_004 | ✅ Covered |
| 5 | User account should be locked after 5 consecutive failed login attempts | TC_LOGIN_005 | ✅ Covered |
| 6 | User can reset the password via a registered email link | TC_LOGIN_006 | ✅ Covered |
| 7 | User session should expire after a defined period of inactivity | TC_LOGIN_007 | ✅ Covered |
| 8 | User can log out and the session should be terminated | TC_LOGIN_008 | ✅ Covered |

**Coverage: 8/8 (100%)**

---

### Menu Browsing Module

| Req # | Requirement | Test Case(s) | Status |
|-------|-------------|--------------|--------|
| 1 | User can view the list of all available food categories | TC_MENU_001 | ✅ Covered |
| 2 | User can browse food items within a selected category | TC_MENU_002 | ✅ Covered |
| 3 | User can view item details including name, description, price, and image | TC_MENU_003 | ✅ Covered |
| 4 | User can search for food items by keyword | TC_MENU_004 | ✅ Covered |
| 5 | User can filter food items by category or dietary preference | TC_MENU_005 | ✅ Covered |
| 6 | Unavailable food items should be displayed as disabled and not selectable | TC_MENU_006 | ✅ Covered |
| 7 | Menu items and prices should load correctly within acceptable response time | TC_MENU_007 | ✅ Covered |

**Coverage: 7/7 (100%)**

---

### Cart Management Module

| Req # | Requirement | Test Case(s) | Status |
|-------|-------------|--------------|--------|
| 1 | User can add food items to the cart | TC_CART_001 | ✅ Covered |
| 2 | User can update items quantity | TC_CART_002 | ✅ Covered |
| 3 | User can remove items from the cart | TC_CART_003 | ✅ Covered |
| 4 | Cart should show correct total price | TC_CART_004 | ✅ Covered |
| 5 | User can apply a coupon code | TC_CART_005 | ✅ Covered |
| 6 | User can complete payment using UPI or Credit Card | TC_CART_006, TC_CART_007 | ✅ Covered |

**Coverage: 6/6 (100%)**

---

### Checkout & Payment Module

| Req # | Requirement | Test Case(s) | Status |
|-------|-------------|--------------|--------|
| 1 | User can proceed to checkout from the cart | TC_CHECKOUT_001 | ✅ Covered |
| 2 | User can view the order summary with item details and total price | TC_CHECKOUT_002 | ✅ Covered |
| 3 | User can enter or select a delivery address | TC_CHECKOUT_003 | ✅ Covered |
| 4 | User can apply a valid coupon or discount code | TC_CHECKOUT_004 | ✅ Covered |
| 5 | System should reject an invalid or expired coupon code with appropriate message | TC_CHECKOUT_005 | ✅ Covered |
| 6 | User can select a payment method (UPI or Credit Card) | TC_CHECKOUT_006 | ✅ Covered |
| 7 | System should process payment and display a confirmation on success | TC_CHECKOUT_007 | ✅ Covered |
| 8 | System should display an error message when payment fails | TC_CHECKOUT_008 | ✅ Covered |
| 9 | User should receive an order confirmation via email or SMS after successful payment | TC_CHECKOUT_009 | ✅ Covered |

**Coverage: 9/9 (100%)**

---

## Summary Dashboard

| Module | Requirements | Test Cases | Coverage |
|--------|-------------|------------|----------|
| Login & Authentication | 8 | 8 | **100%** |
| Menu Browsing | 7 | 7 | **100%** |
| Cart Management | 6 | 7 | **100%** |
| Checkout & Payment | 9 | 9 | **100%** |
| **TOTAL** | **30** | **31** | **100%** |

---

## Coverage Statistics

| Metric | Value |
|--------|-------|
| Total Requirements | 30 |
| Requirements Covered | 30 |
| Requirements Not Covered | 0 |
| Total Test Cases | 31 |
| **Overall Coverage** | **100%** |
| Test Case to Requirement Ratio | 1.03:1 |

---

## Test Type Distribution

| Test Type | Count | Percentage |
|-----------|-------|------------|
| Functional | 23 | 74% |
| Negative | 5 | 16% |
| Security | 2 | 6.5% |
| Performance | 1 | 3.5% |

---

## Test Cases by Module

### Login & Authentication (8 Test Cases)
| Test Case ID | Test Case Name | Type |
|--------------|----------------|------|
| TC_LOGIN_001 | User Registration with Valid Details | Functional |
| TC_LOGIN_002 | User Login with Valid Credentials | Functional |
| TC_LOGIN_003 | Error Message for Invalid Credentials | Negative |
| TC_LOGIN_004 | Error Message for Empty Required Fields | Negative |
| TC_LOGIN_005 | Account Lockout After 5 Failed Attempts | Security |
| TC_LOGIN_006 | Password Reset via Email Link | Functional |
| TC_LOGIN_007 | Session Expiry After Inactivity | Security |
| TC_LOGIN_008 | User Logout and Session Termination | Functional |

### Menu Browsing (7 Test Cases)
| Test Case ID | Test Case Name | Type |
|--------------|----------------|------|
| TC_MENU_001 | View All Food Categories | Functional |
| TC_MENU_002 | Browse Food Items Within Category | Functional |
| TC_MENU_003 | View Food Item Details | Functional |
| TC_MENU_004 | Search Food Items by Keyword | Functional |
| TC_MENU_005 | Filter Food Items by Category or Dietary Preference | Functional |
| TC_MENU_006 | Unavailable Items Display and Selection | Functional |
| TC_MENU_007 | Menu Loading Performance | Performance |

### Cart Management (7 Test Cases)
| Test Case ID | Test Case Name | Type |
|--------------|----------------|------|
| TC_CART_001 | Add Food Items to Cart | Functional |
| TC_CART_002 | Update Item Quantity in Cart | Functional |
| TC_CART_003 | Remove Items from Cart | Functional |
| TC_CART_004 | Cart Total Price Calculation | Functional |
| TC_CART_005 | Apply Coupon Code in Cart | Functional |
| TC_CART_006 | Complete Payment Using UPI | Functional |
| TC_CART_007 | Complete Payment Using Credit Card | Functional |

### Checkout & Payment (9 Test Cases)
| Test Case ID | Test Case Name | Type |
|--------------|----------------|------|
| TC_CHECKOUT_001 | Proceed to Checkout from Cart | Functional |
| TC_CHECKOUT_002 | View Order Summary with Item Details and Total | Functional |
| TC_CHECKOUT_003 | Enter or Select Delivery Address | Functional |
| TC_CHECKOUT_004 | Apply Valid Coupon at Checkout | Functional |
| TC_CHECKOUT_005 | Reject Invalid or Expired Coupon Code | Negative |
| TC_CHECKOUT_006 | Select Payment Method | Functional |
| TC_CHECKOUT_007 | Successful Payment Processing and Confirmation | Functional |
| TC_CHECKOUT_008 | Payment Failure Error Handling | Negative |
| TC_CHECKOUT_009 | Order Confirmation via Email or SMS | Functional |

---

## Coverage Visualization

```
Login & Authentication  [████████████████████] 100%
Menu Browsing           [████████████████████] 100%
Cart Management         [████████████████████] 100%
Checkout & Payment      [████████████████████] 100%
─────────────────────────────────────────────────
OVERALL COVERAGE        [████████████████████] 100%
```

---

*Report Generated: March 19, 2026*
