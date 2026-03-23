import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * CartPage - Page Object for Cart Management functionality
 */
export class CartPage extends BasePage {
  // Locators
  readonly cartContainer: Locator;
  readonly cartItems: Locator;
  readonly emptyCartMessage: Locator;
  readonly cartTotalPrice: Locator;
  readonly cartSubtotal: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly couponInput: Locator;
  readonly applyCouponButton: Locator;
  readonly couponSuccessMessage: Locator;
  readonly couponErrorMessage: Locator;
  readonly discountAmount: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.cartContainer = page.locator('[data-testid="cart-container"]');
    this.cartItems = page.locator('[data-testid="cart-item"]');
    this.emptyCartMessage = page.locator('[data-testid="empty-cart-message"]');
    this.cartTotalPrice = page.locator('[data-testid="cart-total-price"]');
    this.cartSubtotal = page.locator('[data-testid="cart-subtotal"]');
    this.checkoutButton = page.locator('[data-testid="checkout-button"]');
    this.continueShoppingButton = page.locator('[data-testid="continue-shopping-button"]');
    this.couponInput = page.locator('[data-testid="coupon-input"]');
    this.applyCouponButton = page.locator('[data-testid="apply-coupon-button"]');
    this.couponSuccessMessage = page.locator('[data-testid="coupon-success-message"]');
    this.couponErrorMessage = page.locator('[data-testid="coupon-error-message"]');
    this.discountAmount = page.locator('[data-testid="discount-amount"]');
  }

  /**
   * Navigate to cart page
   */
  async navigateToCart(): Promise<void> {
    await this.navigate('/cart');
    await this.waitForPageLoad();
  }

  /**
   * Verify cart page is displayed
   */
  async verifyCartPageDisplayed(): Promise<void> {
    await expect(this.cartContainer).toBeVisible();
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
    await expect(this.cartItems).toHaveCount(0);
  }

  /**
   * Verify cart has items
   */
  async verifyCartHasItems(): Promise<void> {
    await expect(this.emptyCartMessage).not.toBeVisible();
    const count = await this.cartItems.count();
    expect(count).toBeGreaterThan(0);
  }

  /**
   * Get cart item by name
   */
  getCartItem(itemName: string): Locator {
    return this.cartItems.filter({ hasText: itemName });
  }

  /**
   * Verify item is in cart
   */
  async verifyItemInCart(itemName: string): Promise<void> {
    const item = this.getCartItem(itemName);
    await expect(item).toBeVisible();
  }

  /**
   * Verify item is not in cart
   */
  async verifyItemNotInCart(itemName: string): Promise<void> {
    const item = this.getCartItem(itemName);
    await expect(item).not.toBeVisible();
  }

  /**
   * Get item quantity in cart
   */
  async getItemQuantity(itemName: string): Promise<number> {
    const item = this.getCartItem(itemName);
    const quantityElement = item.locator('[data-testid="item-quantity"]');
    const quantityText = await quantityElement.inputValue().catch(async () => {
      return await quantityElement.textContent() || '0';
    });
    return parseInt(quantityText, 10);
  }

  /**
   * Verify item quantity
   */
  async verifyItemQuantity(itemName: string, expectedQuantity: number): Promise<void> {
    const item = this.getCartItem(itemName);
    const quantityElement = item.locator('[data-testid="item-quantity"]');
    await expect(quantityElement).toHaveValue(expectedQuantity.toString());
  }

  /**
   * Increase item quantity
   */
  async increaseItemQuantity(itemName: string): Promise<void> {
    const item = this.getCartItem(itemName);
    const increaseButton = item.locator('[data-testid="increase-quantity-button"]');
    await expect(increaseButton).toBeEnabled();
    await increaseButton.click();
  }

  /**
   * Decrease item quantity
   */
  async decreaseItemQuantity(itemName: string): Promise<void> {
    const item = this.getCartItem(itemName);
    const decreaseButton = item.locator('[data-testid="decrease-quantity-button"]');
    await expect(decreaseButton).toBeEnabled();
    await decreaseButton.click();
  }

  /**
   * Update item quantity directly
   */
  async updateItemQuantity(itemName: string, quantity: number): Promise<void> {
    const item = this.getCartItem(itemName);
    const quantityInput = item.locator('[data-testid="item-quantity"]');
    await quantityInput.fill(quantity.toString());
    await quantityInput.press('Enter');
  }

  /**
   * Remove item from cart
   */
  async removeItem(itemName: string): Promise<void> {
    const item = this.getCartItem(itemName);
    const removeButton = item.locator('[data-testid="remove-item-button"]');
    await expect(removeButton).toBeVisible();
    await removeButton.click();
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Verify cart items count
   */
  async verifyCartItemsCount(expectedCount: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }

  /**
   * Get item subtotal
   */
  async getItemSubtotal(itemName: string): Promise<string> {
    const item = this.getCartItem(itemName);
    const subtotalElement = item.locator('[data-testid="item-subtotal"]');
    return await subtotalElement.textContent() || '';
  }

  /**
   * Get cart total price
   */
  async getCartTotal(): Promise<string> {
    return await this.cartTotalPrice.textContent() || '';
  }

  /**
   * Verify cart total
   */
  async verifyCartTotal(expectedTotal: string): Promise<void> {
    await expect(this.cartTotalPrice).toContainText(expectedTotal);
  }

  /**
   * Apply coupon code
   */
  async applyCoupon(couponCode: string): Promise<void> {
    await this.couponInput.fill(couponCode);
    await this.applyCouponButton.click();
  }

  /**
   * Verify coupon applied successfully
   */
  async verifyCouponApplied(): Promise<void> {
    await expect(this.couponSuccessMessage).toBeVisible();
    await expect(this.discountAmount).toBeVisible();
  }

  /**
   * Verify coupon error
   */
  async verifyCouponError(): Promise<void> {
    await expect(this.couponErrorMessage).toBeVisible();
  }

  /**
   * Click checkout button
   */
  async proceedToCheckout(): Promise<void> {
    await expect(this.checkoutButton).toBeEnabled();
    await this.checkoutButton.click();
  }

  /**
   * Verify checkout button is enabled
   */
  async verifyCheckoutButtonEnabled(): Promise<void> {
    await expect(this.checkoutButton).toBeEnabled();
  }

  /**
   * Click continue shopping button
   */
  async continueShopping(): Promise<void> {
    // Use first() to get the button in cart page (not confirmation page)
    const button = this.continueShoppingButton.first();
    await expect(button).toBeVisible();
    await button.click();
  }

  /**
   * Get all cart item names
   */
  async getAllCartItemNames(): Promise<string[]> {
    const items = await this.cartItems.locator('[data-testid="item-name"]').allTextContents();
    return items;
  }

  /**
   * Verify item details in cart
   */
  async verifyItemDetails(itemName: string, expectedPrice: string, expectedQuantity: number): Promise<void> {
    const item = this.getCartItem(itemName);
    await expect(item).toBeVisible();
    
    const priceElement = item.locator('[data-testid="item-price"]');
    await expect(priceElement).toContainText(expectedPrice);
    
    const quantityElement = item.locator('[data-testid="item-quantity"]');
    await expect(quantityElement).toHaveValue(expectedQuantity.toString());
  }
}
