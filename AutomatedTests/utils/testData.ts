/**
 * Test Data for Cart Management Tests
 */

export const TestData = {
  // Food items for testing
  foodItems: {
    grilledChickenBurger: {
      name: 'Grilled Chicken Burger',
      price: '$12.99',
      category: 'Burgers'
    },
    margheritaPizza: {
      name: 'Margherita Pizza',
      price: '$15.99',
      category: 'Pizza'
    },
    caesarSalad: {
      name: 'Caesar Salad',
      price: '$8.99',
      category: 'Salads'
    },
    chocolateCake: {
      name: 'Chocolate Cake',
      price: '$6.99',
      category: 'Desserts'
    }
  },

  // Categories
  categories: {
    burgers: 'Burgers',
    pizza: 'Pizza',
    salads: 'Salads',
    desserts: 'Desserts',
    beverages: 'Beverages',
    appetizers: 'Appetizers'
  },

  // Coupon codes
  coupons: {
    valid: {
      code: 'SAVE10',
      discount: '10%'
    },
    invalid: {
      code: 'INVALIDCODE'
    },
    expired: {
      code: 'EXPIRED01'
    }
  },

  // Expected messages
  messages: {
    itemAdded: 'Item added to cart',
    itemRemoved: 'Item removed from cart',
    cartEmpty: 'Your cart is empty',
    couponApplied: 'Coupon applied successfully',
    couponInvalid: 'Invalid coupon code',
    couponExpired: 'This coupon has expired'
  }
};

export type FoodItem = typeof TestData.foodItems.grilledChickenBurger;
