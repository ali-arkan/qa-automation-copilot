# Test Case: TC_MENU_001

## View All Food Categories

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_MENU_001 |
| **Module** | Menu Browsing |
| **Feature** | Food Categories Display |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can view the list of all available food categories.

## Preconditions
- Application is accessible
- User is logged in (if required) or on the home page
- Food categories are configured in the system
- Menu data is available

## Test Data
| Expected Categories |
|---------------------|
| Appetizers |
| Main Course |
| Desserts |
| Beverages |
| Salads |
| Fast Food |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the application home page or menu section | Menu page is displayed |
| 2 | Locate the food categories section | Categories section is visible |
| 3 | Observe the list of available categories | All categories are displayed |
| 4 | Verify each category has a name | Category names are visible |
| 5 | Verify each category has an image/icon (if applicable) | Images/icons are displayed |
| 6 | Check if categories are clickable | Categories respond to hover/click |

---

## Expected Results
- All configured food categories are displayed
- Categories are presented in an organized manner (grid/list)
- Each category shows its name clearly
- Category images/icons load correctly (if applicable)
- Categories are clickable and lead to respective item lists
- Layout is responsive and displays correctly on different screen sizes

## Postconditions
- User can select any category to view its items
- Category display state is maintained

---

## Notes
- Empty categories may be hidden or shown with "No items" indicator
- Categories should load within acceptable response time (< 3 seconds)
- Consider lazy loading for category images
