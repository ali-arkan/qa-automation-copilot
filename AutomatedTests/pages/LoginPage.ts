import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage - Page Object for Login and Authentication functionality
 */
export class LoginPage extends BasePage {
  // Locators
  readonly loginContainer: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly registerLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;
  readonly userProfileMenu: Locator;
  readonly userNameDisplay: Locator;

  // Registration form locators
  readonly registerContainer: Locator;
  readonly fullNameInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly phoneNumberInput: Locator;
  readonly registerButton: Locator;

  // Password reset locators
  readonly resetPasswordContainer: Locator;
  readonly resetEmailInput: Locator;
  readonly sendResetLinkButton: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmNewPasswordInput: Locator;
  readonly resetPasswordButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Login form locators
    this.loginContainer = page.locator('[data-testid="login-container"]');
    this.emailInput = page.locator('[data-testid="email-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.registerLink = page.locator('[data-testid="register-link"]');
    this.forgotPasswordLink = page.locator('[data-testid="forgot-password-link"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.successMessage = page.locator('[data-testid="success-message"]');
    this.logoutButton = page.locator('[data-testid="logout-button"]');
    this.userProfileMenu = page.locator('[data-testid="user-profile-menu"]');
    this.userNameDisplay = page.locator('[data-testid="user-name-display"]');

    // Registration form locators
    this.registerContainer = page.locator('[data-testid="register-container"]');
    this.fullNameInput = page.locator('[data-testid="full-name-input"]');
    this.confirmPasswordInput = page.locator('[data-testid="confirm-password-input"]');
    this.phoneNumberInput = page.locator('[data-testid="phone-number-input"]');
    this.registerButton = page.locator('[data-testid="register-button"]');

    // Password reset locators
    this.resetPasswordContainer = page.locator('[data-testid="reset-password-container"]');
    this.resetEmailInput = page.locator('[data-testid="reset-email-input"]');
    this.sendResetLinkButton = page.locator('[data-testid="send-reset-link-button"]');
    this.newPasswordInput = page.locator('[data-testid="new-password-input"]');
    this.confirmNewPasswordInput = page.locator('[data-testid="confirm-new-password-input"]');
    this.resetPasswordButton = page.locator('[data-testid="reset-password-button"]');
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin(): Promise<void> {
    await this.navigate('/login');
    await this.waitForPageLoad();
  }

  /**
   * Verify login page is displayed
   */
  async verifyLoginPageDisplayed(): Promise<void> {
    await expect(this.loginContainer).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Verify successful login
   */
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.userProfileMenu).toBeVisible();
    await expect(this.loginContainer).not.toBeVisible();
  }

  /**
   * Verify login error message
   */
  async verifyLoginError(expectedMessage?: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    if (expectedMessage) {
      await expect(this.errorMessage).toContainText(expectedMessage);
    }
  }

  /**
   * Verify user is logged in with specific name
   */
  async verifyUserLoggedIn(userName: string): Promise<void> {
    await expect(this.userNameDisplay).toContainText(userName);
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    await this.userProfileMenu.click();
    await this.logoutButton.click();
  }

  /**
   * Verify logout success
   */
  async verifyLogoutSuccess(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await expect(this.userProfileMenu).not.toBeVisible();
  }

  /**
   * Navigate to registration page
   */
  async navigateToRegister(): Promise<void> {
    await this.registerLink.click();
    await expect(this.registerContainer).toBeVisible();
  }

  /**
   * Register new user
   */
  async register(
    fullName: string,
    email: string,
    password: string,
    confirmPassword: string,
    phoneNumber: string
  ): Promise<void> {
    await this.fullNameInput.fill(fullName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
    await this.phoneNumberInput.fill(phoneNumber);
    await this.registerButton.click();
  }

  /**
   * Verify registration success
   */
  async verifyRegistrationSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(/registration successful|account created/i);
  }

  /**
   * Navigate to forgot password page
   */
  async navigateToForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
    await expect(this.resetPasswordContainer).toBeVisible();
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string): Promise<void> {
    await this.resetEmailInput.fill(email);
    await this.sendResetLinkButton.click();
  }

  /**
   * Verify reset link sent message
   */
  async verifyResetLinkSent(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(/reset link sent|check your email/i);
  }

  /**
   * Reset password with new password
   */
  async resetPassword(newPassword: string, confirmPassword: string): Promise<void> {
    await this.newPasswordInput.fill(newPassword);
    await this.confirmNewPasswordInput.fill(confirmPassword);
    await this.resetPasswordButton.click();
  }

  /**
   * Verify password reset success
   */
  async verifyPasswordResetSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(/password reset|password changed/i);
  }

  /**
   * Verify field validation error
   */
  async verifyFieldError(fieldName: string): Promise<void> {
    const fieldError = this.page.locator(`[data-testid="${fieldName}-error"]`);
    await expect(fieldError).toBeVisible();
  }

  /**
   * Verify account locked message
   */
  async verifyAccountLocked(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(/account locked|too many attempts/i);
  }

  /**
   * Verify session expired message
   */
  async verifySessionExpired(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(/session expired|please login again/i);
  }

  /**
   * Clear login form
   */
  async clearLoginForm(): Promise<void> {
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Check if user is logged in
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.userProfileMenu.isVisible();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }
}
