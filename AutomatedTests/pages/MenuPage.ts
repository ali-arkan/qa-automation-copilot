import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * MenuPage - Page Object for Menu Browsing functionality
 */
export class MenuPage extends BasePage {
  // Locators
  readonly menuContainer: Locator;
  readonly categoryList: Locator;
  readonly foodItemsList: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly filterDropdown: Locator;
  readonly cartIcon: Locator;
  readonly cartItemCount: Locator;
  readonly addToCartButtons: Locator;
  readonly successToast: Locator;
  readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.menuContainer = page.locator('[data-testid="menu-container"]');
    this.categoryList = page.locator('[data-testid="category-list"]');
    this.foodItemsList = page.locator('[data-testid="food-items-list"]');
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
    this.filterDropdown = page.locator('[data-testid="filter-dropdown"]');
    this.cartIcon = page.locator('[data-testid="cart-icon"]');
    this.cartItemCount = page.locator('[data-testid="cart-item-count"]');
    this.addToCartButtons = page.locator('[data-testid="add-to-cart-button"]');
    this.successToast = page.locator('[data-testid="success-toast"]');
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]');
  }

  /**
   * Navigate to menu page
   */
  async navigateToMenu(): Promise<void> {
    await this.navigate('/menu');
    await this.waitForPageLoad();
  }

  /**
   * Verify menu page is displayed
   */
  async verifyMenuPageDisplayed(): Promise<void> {
    await expect(this.menuContainer).toBeVisible();
    await expect(this.categoryList).toBeVisible();
  }

  /**
   * Get all categories
   */
  async getCategories(): Promise<Locator> {
    return this.categoryList.locator('[data-testid="category-item"]');
  }

  /**
   * Select a food category by name
   */
  async selectCategory(categoryName: string): Promise<void> {
    const category = this.categoryList.locator(`[data-testid="category-item"]:has-text("${categoryName}")`);
    await expect(category).toBeVisible();
    await category.click();
    await this.waitForItemsToLoad();
  }

  /**
   * Wait for food items to load
   */
  async waitForItemsToLoad(): Promise<void> {
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
    await expect(this.foodItemsList).toBeVisible();
  }

  /**
   * Get food item by name
   */
  getFoodItem(itemName: string): Locator {
    return this.foodItemsList.locator(`[data-testid="food-item"]:has-text("${itemName}")`);
  }

  /**
   * Verify food item is visible
   */
  async verifyFoodItemVisible(itemName: string): Promise<void> {
    const item = this.getFoodItem(itemName);
    await expect(item).toBeVisible();
  }

  /**
   * Add item to cart by item name
   */
  async addItemToCart(itemName: string): Promise<void> {
    const item = this.getFoodItem(itemName);
    const addButton = item.locator('[data-testid="add-to-cart-button"]');
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
    await addButton.click();
  }

  /**
   * Add item to cart by index
   */
  async addItemToCartByIndex(index: number): Promise<void> {
    const addButton = this.addToCartButtons.nth(index);
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
    await addButton.click();
  }

  /**
   * Verify success toast/message is displayed
   */
  async verifySuccessMessage(): Promise<void> {
    await expect(this.successToast).toBeVisible();
    await expect(this.successToast).toContainText(/added|success/i);
  }

  /**
   * Wait for success toast to disappear
   */
  async waitForSuccessToastToDisappear(): Promise<void> {
    await this.successToast.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<number> {
    const countText = await this.cartItemCount.textContent();
    return parseInt(countText || '0', 10);
  }

  /**
   * Verify cart item count
   */
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    await expect(this.cartItemCount).toHaveText(expectedCount.toString());
  }

  /**
   * Click on cart icon to navigate to cart
   */
  async clickCartIcon(): Promise<void> {
    await this.cartIcon.click();
  }

  /**
   * Search for food item
   */
  async searchFoodItem(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await this.waitForItemsToLoad();
  }

  /**
   * Get item price by name
   */
  async getItemPrice(itemName: string): Promise<string> {
    const item = this.getFoodItem(itemName);
    const priceElement = item.locator('[data-testid="item-price"]');
    return await priceElement.textContent() || '';
  }

  /**
   * Get all visible food items count
   */
  async getVisibleItemsCount(): Promise<number> {
    const items = this.foodItemsList.locator('[data-testid="food-item"]');
    return await items.count();
  }
}
