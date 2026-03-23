# Test Case: TC_MENU_005

## Filter Food Items by Category or Dietary Preference

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_MENU_005 |
| **Module** | Menu Browsing |
| **Feature** | Item Filtering |
| **Priority** | Medium |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can filter food items by category or dietary preference.

## Preconditions
- Application is accessible
- User is on the menu page
- Filter options are available
- Items have category and dietary tags configured

## Test Data
| Filter Type | Filter Value | Expected Results |
|-------------|--------------|------------------|
| Category | Appetizers | Only appetizer items |
| Dietary | Vegetarian | Only vegetarian items |
| Dietary | Vegan | Only vegan items |
| Dietary | Gluten-Free | Only gluten-free items |
| Multiple | Vegetarian + Appetizers | Vegetarian appetizers only |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the menu page | Menu page is displayed |
| 2 | Locate the filter options | Filter controls are visible |
| 3 | Select a category filter (e.g., "Appetizers") | Filter is applied |
| 4 | Observe the filtered results | Only appetizer items shown |
| 5 | Clear the category filter | All items are shown again |
| 6 | Select a dietary preference (e.g., "Vegetarian") | Filter is applied |
| 7 | Observe the filtered results | Only vegetarian items shown |
| 8 | Apply multiple filters simultaneously | Multiple filters active |
| 9 | Observe the combined filtered results | Items matching ALL filters shown |
| 10 | Clear all filters | All items are displayed |
| 11 | Apply filter with no matching items | Filter applied |
| 12 | Observe the results | "No items match filters" message |

---

## Expected Results
- Filter options are clearly visible and accessible
- Applying a filter immediately updates the item list
- Filtered results accurately match the selected criteria
- Multiple filters can be applied simultaneously
- Filter count or indicator shows active filters
- Clear/reset option removes all filters
- "No results" message when filters have no matches
- Filter state is maintained during browsing

## Postconditions
- User can browse filtered items
- Filters can be modified or cleared

---

## Notes
- Consider using filter chips for easy management
- Filter combinations should use AND logic by default
- Dietary icons/badges help quick identification
- Popular filters may be shown prominently
