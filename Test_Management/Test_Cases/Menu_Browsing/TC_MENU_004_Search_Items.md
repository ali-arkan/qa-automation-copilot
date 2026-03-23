# Test Case: TC_MENU_004

## Search Food Items by Keyword

| Field | Value |
|-------|-------|
| **Test Case ID** | TC_MENU_004 |
| **Module** | Menu Browsing |
| **Feature** | Item Search |
| **Priority** | High |
| **Test Type** | Functional |
| **Automation Status** | To Be Automated |

---

## Description
Verify that the user can search for food items by keyword.

## Preconditions
- Application is accessible
- User is on the menu page
- Search functionality is enabled
- Menu contains various food items

## Test Data
| Search Keyword | Expected Results |
|----------------|------------------|
| "Burger" | All burger items |
| "Pizza" | All pizza items |
| "Chicken" | Items containing chicken |
| "xyz123" | No results (invalid search) |
| "" (empty) | All items or search prompt |

---

## Test Steps

| Step # | Action | Expected Result |
|--------|--------|-----------------|
| 1 | Navigate to the menu page | Menu page is displayed |
| 2 | Locate the search bar/field | Search field is visible |
| 3 | Enter a valid keyword (e.g., "Burger") | Text is entered in search field |
| 4 | Press Enter or click Search button | Search is executed |
| 5 | Observe the search results | Matching items are displayed |
| 6 | Verify results match the keyword | All results contain "Burger" |
| 7 | Clear the search field | Search field is cleared |
| 8 | Enter a keyword with no matches | Text is entered |
| 9 | Execute the search | Search is processed |
| 10 | Observe the results | "No results found" message displayed |
| 11 | Test partial keyword search | Partial match results shown |

---

## Expected Results
- Search results display all items matching the keyword
- Matching is performed on item name and/or description
- Results are displayed quickly (< 2 seconds)
- "No results found" message for invalid searches
- Search is case-insensitive
- Partial word matching works (e.g., "burg" finds "Burger")
- Search results can be further filtered or sorted
- Clear option resets the search

## Postconditions
- User can view and select items from search results
- Search state can be cleared

---

## Notes
- Consider implementing search suggestions/autocomplete
- Search should handle special characters gracefully
- Recent searches may be stored for user convenience
- Search analytics may be collected for improving results
