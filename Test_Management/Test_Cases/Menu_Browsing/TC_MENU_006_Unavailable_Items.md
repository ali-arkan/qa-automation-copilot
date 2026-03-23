# Test Case: TC_MENU_006

## Unavailable Items Display and Selection

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_MENU_006 |
| **Module** | Menu Browsing |
| **Feature** | Unavailable Item Handling |
| **Priority** | Medium |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that unavailable food items are displayed as disabled and not selectable.

## Preconditions
- Application is accessible
- User is on the menu page
- At least one food item is marked as unavailable
- Mix of available and unavailable items exist

## Test Data
| Item Name | Availability Status |
|-----------|---------------------|
| Grilled Chicken | Available |
| Special Pasta | Unavailable |
| Caesar Salad | Available |
| Seasonal Soup | Unavailable |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the menu page | Menu page is displayed |
| 2 | Browse to a category with unavailable items | Category items are displayed |
| 3 | Locate an unavailable item | Item is visible but appears different |
| 4 | Observe the visual indication | Item appears grayed out or has "Unavailable" label |
| 5 | Attempt to click on the unavailable item | Click action is attempted |
| 6 | Observe the system behavior | Item is not selectable or shows unavailable message |
| 7 | Verify "Add to Cart" is disabled | Add to Cart button is not clickable |
| 8 | Compare with available item appearance | Available items look normal and clickable |
| 9 | Attempt to add unavailable item to cart | Action is attempted |
| 10 | Observe the result | Item cannot be added to cart |

---

## Expected Results
- Unavailable items are visually distinguished (grayed out, opacity reduced)
- "Unavailable" or "Out of Stock" label is displayed
- Unavailable items cannot be selected for details (or show limited details)
- "Add to Cart" button is disabled for unavailable items
- Clicking unavailable item shows informative message (if clickable)
- Available items function normally alongside unavailable ones
- Unavailable items may show "Notify me" option

## Postconditions
- User cannot add unavailable items to cart
- User can continue browsing available items

---

## Notes
- Consider showing expected availability date if known
- "Notify when available" feature enhances user experience
- Unavailable items should not appear in search results (optional)
- Admin should be able to toggle availability easily
