# Test Case: TC_MENU_002

## Browse Food Items Within Category

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_MENU_002 |
| **Module** | Menu Browsing |
| **Feature** | Category Item Browsing |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can browse food items within a selected category.

## Preconditions
- Application is accessible
- User is on the menu page
- Categories contain food items
- At least one category has multiple items

## Test Data
| Field | Value |
|-------|-------|
| Selected Category | Main Course |
| Expected Items | Multiple food items within the category |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the menu page | Menu page with categories is displayed |
| 2 | Click on a food category (e.g., "Main Course") | Category is selected |
| 3 | Wait for the items to load | Loading indicator may appear briefly |
| 4 | Observe the list of food items | Items within the category are displayed |
| 5 | Scroll through the items list | All items are accessible via scrolling |
| 6 | Verify each item shows basic info | Name and price are visible |
| 7 | Navigate back to categories | Categories page is displayed |
| 8 | Select a different category | Different category items are shown |

---

## Expected Results
- All food items within the selected category are displayed
- Items are presented in a clear, organized format
- Each item shows at minimum: name and price
- Item images are displayed (if available)
- Items list is scrollable if there are many items
- Pagination or infinite scroll works correctly (if implemented)
- User can navigate between categories seamlessly

## Postconditions
- User can select any item for detailed view
- Category selection state may be maintained

---

## Notes
- Consider performance for categories with many items
- Items should be sorted in a logical order (alphabetical, popularity, etc.)
- Empty categories should display an appropriate message
