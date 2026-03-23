# Test Case: TC_CART_001

## Add Food Items to Cart

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_CART_001 |
| **Module** | Cart Management |
| **Feature** | Add to Cart |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can add food items to the cart.

## Preconditions
- Application is accessible
- User is logged in (if required)
- User is on the menu page
- Food items are available

## Test Data
| Item Name | Price | Quantity |
|-----------|-------|----------|
| Grilled Chicken Burger | $12.99 | 1 |
| Margherita Pizza | $15.99 | 2 |
| Caesar Salad | $8.99 | 1 |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the menu page | Menu page is displayed |
| 2 | Select a food category | Category items are displayed |
| 3 | Locate an available food item | Item is visible |
| 4 | Click on "Add to Cart" button | Item is added to cart |
| 5 | Observe the cart icon/indicator | Cart count increases by 1 |
| 6 | Verify success feedback | Success message or animation shown |
| 7 | Add another item to the cart | Second item is added |
| 8 | Verify cart count updates | Cart shows 2 items |
| 9 | Add the same item again | Same item added again |
| 10 | Verify quantity increases | Item quantity increases instead of duplicate |
| 11 | Navigate to the cart page | Cart page is displayed |
| 12 | Verify all added items are present | All items shown in cart |

---

## Expected Results
- Item is successfully added to the cart
- Cart icon shows updated item count
- Visual feedback confirms the addition (toast, animation)
- Same item added multiple times increases quantity
- Cart persists across page navigation
- Item details (name, price, quantity) are correct in cart
- User can continue shopping after adding items

## Postconditions
- Cart contains the added items
- User can proceed to checkout

---

## Notes
- Consider maximum quantity limits per item
- Handle out-of-stock scenarios during add-to-cart
- Cart should persist for logged-in users across sessions
- Guest cart may use local storage
