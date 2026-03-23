# Food Ordering System - Playwright Automation Tests

## Overview

This project contains Playwright UI automation tests for the Food Ordering System, following the Page Object Model (POM) design pattern.

## Project Structure

```
AutomatedTests/
├── pages/                          # Page Object classes
│   ├── BasePage.ts                 # Base page with common methods
│   ├── MenuPage.ts                 # Menu browsing page object
│   ├── CartPage.ts                 # Cart management page object
│   └── index.ts                    # Page exports
├── tests/                          # Test specifications
│   └── cart/
│       └── TC_CART_001_AddItemsToCart.spec.ts
├── utils/                          # Utilities and test data
│   └── testData.ts                 # Test data constants
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   cd AutomatedTests
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Set environment variables (optional):**
   ```bash
   export BASE_URL=http://localhost:3000
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests with Playwright UI
```bash
npm run test:ui
```

### Run cart tests only
```bash
npm run test:cart
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run report
```

## Test Cases Covered

### TC_CART_001: Add Food Items to Cart

| Test ID | Description |
|---------|-------------|
| TC_CART_001_01 | User can add a single food item to cart |
| TC_CART_001_02 | User can add multiple different items to cart |
| TC_CART_001_03 | Adding same item multiple times increases quantity |
| TC_CART_001_04 | Cart persists across page navigation |
| TC_CART_001_05 | Verify item details are correct in cart |
| TC_CART_001_06 | User can continue shopping after adding items |
| TC_CART_001_07 | Cart icon shows updated item count |
| TC_CART_001_08 | Verify all added items are present in cart |

## Page Objects

### BasePage
Common methods for all pages:
- `navigate(path)` - Navigate to URL
- `waitForPageLoad()` - Wait for page to load
- `takeScreenshot(name)` - Capture screenshot

### MenuPage
Menu browsing functionality:
- `navigateToMenu()` - Go to menu page
- `selectCategory(name)` - Select food category
- `addItemToCart(itemName)` - Add item to cart
- `verifyCartItemCount(count)` - Verify cart count
- `searchFoodItem(keyword)` - Search for food

### CartPage
Cart management functionality:
- `navigateToCart()` - Go to cart page
- `verifyItemInCart(name)` - Check item in cart
- `getItemQuantity(name)` - Get item quantity
- `removeItem(name)` - Remove item from cart
- `applyCoupon(code)` - Apply coupon code

## Locator Strategy

The tests use `data-testid` attributes for reliable element selection:

| Element | Locator |
|---------|---------|
| Menu Container | `[data-testid="menu-container"]` |
| Category List | `[data-testid="category-list"]` |
| Food Item | `[data-testid="food-item"]` |
| Add to Cart Button | `[data-testid="add-to-cart-button"]` |
| Cart Icon | `[data-testid="cart-icon"]` |
| Cart Item Count | `[data-testid="cart-item-count"]` |

## Configuration

The `playwright.config.ts` includes:
- Multi-browser testing (Chromium, Firefox, WebKit)
- Screenshot on failure
- Video recording on failure
- HTML and list reporters
- Retry on CI environments

## Best Practices

1. **Page Object Model** - All page interactions are encapsulated in page classes
2. **Locator Assertions** - Using Playwright's built-in assertions with auto-waiting
3. **Test Data Separation** - Test data is maintained in `utils/testData.ts`
4. **Reusable Methods** - Common operations are abstracted into reusable methods
5. **Clear Naming** - Test names follow the pattern `TC_XXX_YY: Description`

## Troubleshooting

### Tests fail with "Cannot find module '@playwright/test'"
Run `npm install` to install dependencies.

### Browser not found
Run `npx playwright install` to install browsers.

### Tests timeout
Increase timeout in `playwright.config.ts` or check if the application is running.
