// Food Items Data
const foodItems = [
  { id: 1, name: 'Grilled Chicken Burger', description: 'Juicy grilled chicken with fresh veggies', price: 12.99, category: 'Burgers', emoji: '🍔', available: true },
  { id: 2, name: 'Classic Beef Burger', description: 'Premium beef patty with cheese', price: 14.99, category: 'Burgers', emoji: '🍔', available: true },
  { id: 3, name: 'Veggie Burger', description: 'Plant-based patty with special sauce', price: 11.99, category: 'Burgers', emoji: '🍔', available: true },
  { id: 4, name: 'Margherita Pizza', description: 'Fresh tomatoes, mozzarella, basil', price: 15.99, category: 'Pizza', emoji: '🍕', available: true },
  { id: 5, name: 'Pepperoni Pizza', description: 'Classic pepperoni with extra cheese', price: 17.99, category: 'Pizza', emoji: '🍕', available: true },
  { id: 6, name: 'BBQ Chicken Pizza', description: 'BBQ sauce, chicken, onions', price: 18.99, category: 'Pizza', emoji: '🍕', available: false },
  { id: 7, name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons', price: 8.99, category: 'Salads', emoji: '🥗', available: true },
  { id: 8, name: 'Greek Salad', description: 'Feta cheese, olives, cucumbers', price: 9.99, category: 'Salads', emoji: '🥗', available: true },
  { id: 9, name: 'Chocolate Cake', description: 'Rich chocolate layers with ganache', price: 6.99, category: 'Desserts', emoji: '🍰', available: true },
  { id: 10, name: 'Cheesecake', description: 'Creamy New York style', price: 7.99, category: 'Desserts', emoji: '🍰', available: true },
  { id: 11, name: 'Ice Cream Sundae', description: 'Vanilla ice cream with toppings', price: 5.99, category: 'Desserts', emoji: '🍨', available: true },
  { id: 12, name: 'Coca Cola', description: 'Classic refreshment', price: 2.99, category: 'Beverages', emoji: '🥤', available: true },
  { id: 13, name: 'Fresh Lemonade', description: 'Freshly squeezed lemons', price: 3.99, category: 'Beverages', emoji: '🍋', available: true },
  { id: 14, name: 'Iced Coffee', description: 'Cold brew with ice', price: 4.99, category: 'Beverages', emoji: '☕', available: true },
];

// Valid Coupons
const validCoupons = {
  'SAVE10': { type: 'percent', value: 10 },
  'FLAT5': { type: 'fixed', value: 5 },
  'WELCOME20': { type: 'percent', value: 20 },
};

// State
let cart = [];
let currentUser = null;
let appliedCoupon = null;
let currentCategory = 'all';
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderFoodItems();
  showPage('menu');
  setupPaymentToggle();
});

// Page Navigation
function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
  });
  
  // Show requested page
  const pageId = pageName + 'Page';
  const page = document.getElementById(pageId);
  if (page) {
    page.style.display = 'block';
  }
  
  // Update based on page
  if (pageName === 'cart') {
    renderCart();
  } else if (pageName === 'checkout') {
    renderCheckoutSummary();
  } else if (pageName === 'menu') {
    renderFoodItems();
  }
}

function showCart() {
  showPage('cart');
}

// Food Items
function renderFoodItems() {
  const container = document.getElementById('foodItemsList');
  let items = foodItems;
  
  // Filter by category
  if (currentCategory !== 'all') {
    items = items.filter(item => item.category === currentCategory);
  }
  
  // Filter by search
  if (searchQuery) {
    items = items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  container.innerHTML = items.map(item => `
    <div class="food-item ${!item.available ? 'unavailable' : ''}" data-testid="food-item">
      <div class="food-item-image">${item.emoji}</div>
      <div class="food-item-details">
        <div class="food-item-name" data-testid="item-name">${item.name}</div>
        <div class="food-item-description">${item.description}</div>
        <div class="food-item-footer">
          <span class="food-item-price" data-testid="item-price">$${item.price.toFixed(2)}</span>
          ${item.available 
            ? `<button class="add-to-cart-btn" data-testid="add-to-cart-button" onclick="addToCart(${item.id})">Add to Cart</button>`
            : `<span class="unavailable-badge">Unavailable</span>`
          }
        </div>
      </div>
    </div>
  `).join('');
}

function filterByCategory(category) {
  currentCategory = category;
  
  // Update active state
  document.querySelectorAll('.category-item').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });
  
  renderFoodItems();
}

function searchItems() {
  searchQuery = document.getElementById('searchInput').value;
  renderFoodItems();
}

// Cart Functions
function addToCart(itemId) {
  const item = foodItems.find(i => i.id === itemId);
  if (!item || !item.available) return;
  
  const existingItem = cart.find(i => i.id === itemId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  
  saveCart();
  updateCartCount();
  showToast('Item added to cart');
}

function updateQuantity(itemId, change) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;
  
  item.quantity += change;
  
  if (item.quantity <= 0) {
    removeFromCart(itemId);
  } else {
    saveCart();
    renderCart();
  }
}

function setQuantity(itemId, quantity) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;
  
  const newQuantity = parseInt(quantity);
  if (newQuantity <= 0) {
    removeFromCart(itemId);
  } else {
    item.quantity = newQuantity;
    saveCart();
    renderCart();
  }
}

function removeFromCart(itemId) {
  cart = cart.filter(i => i.id !== itemId);
  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const emptyMessage = document.getElementById('emptyCartMessage');
  const summary = document.getElementById('cartSummary');
  
  if (cart.length === 0) {
    container.innerHTML = '';
    emptyMessage.style.display = 'block';
    summary.style.display = 'none';
    return;
  }
  
  emptyMessage.style.display = 'none';
  summary.style.display = 'block';
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-testid="cart-item">
      <div class="cart-item-image">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name" data-testid="item-name">${item.name}</div>
        <div class="cart-item-price" data-testid="item-price">$${item.price.toFixed(2)}</div>
      </div>
      <div class="quantity-controls">
        <button data-testid="decrease-quantity-button" onclick="updateQuantity(${item.id}, -1)">-</button>
        <input type="number" data-testid="item-quantity" value="${item.quantity}" 
               onchange="setQuantity(${item.id}, this.value)" min="1">
        <button data-testid="increase-quantity-button" onclick="updateQuantity(${item.id}, 1)">+</button>
      </div>
      <div class="cart-item-subtotal" data-testid="item-subtotal">$${(item.price * item.quantity).toFixed(2)}</div>
      <button class="remove-btn" data-testid="remove-item-button" onclick="removeFromCart(${item.id})">×</button>
    </div>
  `).join('');
  
  updateCartTotals();
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = 0;
  
  if (appliedCoupon) {
    if (validCoupons[appliedCoupon].type === 'percent') {
      discount = subtotal * (validCoupons[appliedCoupon].value / 100);
    } else {
      discount = validCoupons[appliedCoupon].value;
    }
  }
  
  const total = subtotal - discount;
  
  document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
  
  const discountRow = document.getElementById('discountRow');
  if (discount > 0) {
    discountRow.style.display = 'flex';
    document.getElementById('discountAmount').textContent = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('[data-testid="cart-item-count"]').textContent = count;
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem('cart');
  if (saved) {
    cart = JSON.parse(saved);
    updateCartCount();
  }
}

// Coupon Functions
function applyCoupon() {
  const code = document.getElementById('couponInput').value.toUpperCase();
  const successMsg = document.getElementById('couponSuccess');
  const errorMsg = document.getElementById('couponError');
  
  successMsg.style.display = 'none';
  errorMsg.style.display = 'none';
  
  if (!code) {
    errorMsg.textContent = 'Please enter a coupon code';
    errorMsg.style.display = 'block';
    return;
  }
  
  if (validCoupons[code]) {
    appliedCoupon = code;
    successMsg.textContent = `Coupon applied! ${validCoupons[code].type === 'percent' ? validCoupons[code].value + '% off' : '$' + validCoupons[code].value + ' off'}`;
    successMsg.style.display = 'block';
    updateCartTotals();
  } else {
    errorMsg.textContent = 'Invalid coupon code';
    errorMsg.style.display = 'block';
  }
}

// Authentication Functions
async function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const errorDiv = document.getElementById('loginError');
  
  errorDiv.style.display = 'none';
  
  if (!email || !password) {
    errorDiv.textContent = 'Please fill in all fields';
    errorDiv.style.display = 'block';
    return;
  }
  
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      currentUser = data.user;
      updateUserSection();
      showPage('menu');
    } else {
      errorDiv.textContent = data.message;
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    errorDiv.textContent = 'Login failed. Please try again.';
    errorDiv.style.display = 'block';
  }
}

async function handleRegister(event) {
  event.preventDefault();
  
  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const phone = document.getElementById('phone').value;
  const errorDiv = document.getElementById('registerError');
  const successDiv = document.getElementById('registerSuccess');
  
  errorDiv.style.display = 'none';
  successDiv.style.display = 'none';
  
  if (password !== confirmPassword) {
    errorDiv.textContent = 'Passwords do not match';
    errorDiv.style.display = 'block';
    return;
  }
  
  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, phone })
    });
    
    const data = await response.json();
    
    if (data.success) {
      successDiv.textContent = 'Registration successful! Please login.';
      successDiv.style.display = 'block';
      setTimeout(() => showPage('login'), 2000);
    } else {
      errorDiv.textContent = data.message;
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    errorDiv.textContent = 'Registration failed. Please try again.';
    errorDiv.style.display = 'block';
  }
}

async function handleResetPassword(event) {
  event.preventDefault();
  
  const email = document.getElementById('resetEmail').value;
  const successDiv = document.getElementById('resetSuccess');
  
  try {
    const response = await fetch('/api/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    
    const data = await response.json();
    successDiv.textContent = data.message;
    successDiv.style.display = 'block';
  } catch (error) {
    successDiv.textContent = 'Reset link sent to your email';
    successDiv.style.display = 'block';
  }
}

function logout() {
  currentUser = null;
  updateUserSection();
  showPage('login');
}

function updateUserSection() {
  const userSection = document.getElementById('userSection');
  
  if (currentUser) {
    userSection.innerHTML = `
      <div class="user-profile" data-testid="user-profile-menu">
        <span data-testid="user-name-display">${currentUser.name}</span>
        <button data-testid="logout-button" onclick="logout()">Logout</button>
      </div>
    `;
  } else {
    userSection.innerHTML = `
      <button data-testid="login-nav-button" onclick="showPage('login')">Login</button>
    `;
  }
}

// Checkout Functions
function setupPaymentToggle() {
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      document.getElementById('upiFields').style.display = e.target.value === 'upi' ? 'block' : 'none';
      document.getElementById('cardFields').style.display = e.target.value === 'card' ? 'block' : 'none';
    });
  });
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItems');
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  container.innerHTML = cart.map(item => `
    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
      <span>${item.name} × ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');
  
  document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

function handleCheckout(event) {
  event.preventDefault();
  
  // Generate order ID
  const orderId = 'ORD-' + Date.now();
  document.getElementById('orderId').textContent = orderId;
  
  // Clear cart
  cart = [];
  appliedCoupon = null;
  saveCart();
  updateCartCount();
  
  // Show confirmation
  showPage('confirmation');
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('successToast');
  toast.textContent = message;
  toast.style.display = 'block';
  
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2000);
}
