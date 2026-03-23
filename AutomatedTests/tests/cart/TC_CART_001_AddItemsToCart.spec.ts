import { test, expect } from '@playwright/test';
import { MenuPage, CartPage } from '../../pages';
import { TestData } from '../../utils/testData';

/**
 * Test Suite: TC_CART_001 - Add Food Items to Cart
 * 
 * Description: Verify that the user can add food items to the cart.
 * Module: Cart Management
 * Priority: High
 * Test Type: Functional
 */
test.describe('TC_CART_001: Add Food Items to Cart', () => {
  let menuPage: MenuPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    menuPage = new MenuPage(page);
    cartPage = new CartPage(page);
  });

  test('TC_CART_001_01: User can add a single food item to cart', async ({ page }) => {
    // Step 1: Navigate to the menu page
    await menuPage.navigateToMenu();
    
    // Verify menu page is displayed
    await menuPage.verifyMenuPageDisplayed();

    // Step 2: Select a food category
    await menuPage.selectCategory(TestData.foodItems.grilledChickenBurger.category);

    // Step 3: Locate an available food item
    await menuPage.verifyFoodItemVisible(TestData.foodItems.grilledChickenBurger.name);

    // Step 4: Click on "Add to Cart" button
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);

    // Step 5 & 6: Verify cart count increases and success feedback
    await menuPage.verifySuccessMessage();
    await menuPage.verifyCartItemCount(1);
  });

  test('TC_CART_001_02: User can add multiple different items to cart', async ({ page }) => {
    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Add first item - Grilled Chicken Burger
    await menuPage.selectCategory(TestData.foodItems.grilledChickenBurger.category);
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifySuccessMessage();
    await menuPage.waitForSuccessToastToDisappear();

    // Verify cart count is 1
    await menuPage.verifyCartItemCount(1);

    // Add second item - Margherita Pizza
    await menuPage.selectCategory(TestData.foodItems.margheritaPizza.category);
    await menuPage.addItemToCart(TestData.foodItems.margheritaPizza.name);
    await menuPage.verifySuccessMessage();

    // Verify cart count updates to 2
    await menuPage.verifyCartItemCount(2);

    // Navigate to cart and verify items
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();
    await cartPage.verifyCartHasItems();
    await cartPage.verifyItemInCart(TestData.foodItems.grilledChickenBurger.name);
    await cartPage.verifyItemInCart(TestData.foodItems.margheritaPizza.name);
  });

  test('TC_CART_001_03: Adding same item multiple times increases quantity', async ({ page }) => {
    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Select category and add item first time
    await menuPage.selectCategory(TestData.foodItems.grilledChickenBurger.category);
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifySuccessMessage();
    await menuPage.waitForSuccessToastToDisappear();

    // Add same item again
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifySuccessMessage();
    await menuPage.waitForSuccessToastToDisappear();

    // Add same item third time
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifySuccessMessage();

    // Navigate to cart
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();

    // Verify item quantity is 3 (not 3 separate items)
    await cartPage.verifyItemInCart(TestData.foodItems.grilledChickenBurger.name);
    const quantity = await cartPage.getItemQuantity(TestData.foodItems.grilledChickenBurger.name);
    expect(quantity).toBe(3);

    // Verify only 1 line item in cart
    await cartPage.verifyCartItemsCount(1);
  });

  test('TC_CART_001_04: Cart persists across page navigation', async ({ page }) => {
    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Add item to cart
    await menuPage.selectCategory(TestData.foodItems.caesarSalad.category);
    await menuPage.addItemToCart(TestData.foodItems.caesarSalad.name);
    await menuPage.verifySuccessMessage();
    await menuPage.verifyCartItemCount(1);

    // Navigate to a different category
    await menuPage.selectCategory(TestData.foodItems.margheritaPizza.category);

    // Verify cart count still shows 1
    await menuPage.verifyCartItemCount(1);

    // Navigate back to menu
    await menuPage.navigateToMenu();

    // Verify cart count persists
    await menuPage.verifyCartItemCount(1);

    // Navigate to cart and verify item is present
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();
    await cartPage.verifyItemInCart(TestData.foodItems.caesarSalad.name);
  });

  test('TC_CART_001_05: Verify item details are correct in cart', async ({ page }) => {
    const testItem = TestData.foodItems.grilledChickenBurger;

    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Add item to cart
    await menuPage.selectCategory(testItem.category);
    await menuPage.addItemToCart(testItem.name);
    await menuPage.verifySuccessMessage();

    // Navigate to cart
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();

    // Verify item details (name, price, quantity)
    await cartPage.verifyItemInCart(testItem.name);
    await cartPage.verifyItemDetails(testItem.name, testItem.price, 1);
  });

  test('TC_CART_001_06: User can continue shopping after adding items', async ({ page }) => {
    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Add first item
    await menuPage.selectCategory(TestData.foodItems.grilledChickenBurger.category);
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifySuccessMessage();

    // Navigate to cart
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();
    await cartPage.verifyItemInCart(TestData.foodItems.grilledChickenBurger.name);

    // Continue shopping
    await cartPage.continueShopping();

    // Verify back on menu page
    await menuPage.verifyMenuPageDisplayed();

    // Add another item
    await menuPage.selectCategory(TestData.foodItems.margheritaPizza.category);
    await menuPage.addItemToCart(TestData.foodItems.margheritaPizza.name);
    await menuPage.verifySuccessMessage();

    // Verify cart now has 2 items
    await menuPage.verifyCartItemCount(2);
  });

  test('TC_CART_001_07: Cart icon shows updated item count', async ({ page }) => {
    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Initially cart should be empty or show 0
    const initialCount = await menuPage.getCartItemCount();
    expect(initialCount).toBe(0);

    // Add first item
    await menuPage.selectCategory(TestData.foodItems.grilledChickenBurger.category);
    await menuPage.addItemToCart(TestData.foodItems.grilledChickenBurger.name);
    await menuPage.verifyCartItemCount(1);

    // Add second item
    await menuPage.selectCategory(TestData.foodItems.margheritaPizza.category);
    await menuPage.addItemToCart(TestData.foodItems.margheritaPizza.name);
    await menuPage.verifyCartItemCount(2);

    // Add third item
    await menuPage.selectCategory(TestData.foodItems.caesarSalad.category);
    await menuPage.addItemToCart(TestData.foodItems.caesarSalad.name);
    await menuPage.verifyCartItemCount(3);
  });

  test('TC_CART_001_08: Verify all added items are present in cart', async ({ page }) => {
    const itemsToAdd = [
      TestData.foodItems.grilledChickenBurger,
      TestData.foodItems.margheritaPizza,
      TestData.foodItems.caesarSalad
    ];

    // Navigate to the menu page
    await menuPage.navigateToMenu();
    await menuPage.verifyMenuPageDisplayed();

    // Add all items
    for (const item of itemsToAdd) {
      await menuPage.selectCategory(item.category);
      await menuPage.addItemToCart(item.name);
      await menuPage.verifySuccessMessage();
      await menuPage.waitForSuccessToastToDisappear();
    }

    // Verify cart count
    await menuPage.verifyCartItemCount(itemsToAdd.length);

    // Navigate to cart
    await menuPage.clickCartIcon();
    await cartPage.verifyCartPageDisplayed();

    // Verify all items are in cart
    await cartPage.verifyCartItemsCount(itemsToAdd.length);
    for (const item of itemsToAdd) {
      await cartPage.verifyItemInCart(item.name);
    }

    // Verify all item names
    const cartItemNames = await cartPage.getAllCartItemNames();
    for (const item of itemsToAdd) {
      expect(cartItemNames).toContain(item.name);
    }
  });
});
