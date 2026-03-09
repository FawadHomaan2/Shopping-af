/**
 * Shopping.af - Modern eCommerce Website
 * Complete JavaScript Functionality
 */

// ========================================
// PRODUCT DATA
// ========================================
const products = [
    // Electronics
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 199.99,
        originalPrice: null,
        rating: 4.8,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        badge: "New"
    },
    {
        id: 3,
        name: "Laptop Stand Adjustable",
        category: "electronics",
        price: 39.99,
        originalPrice: 49.99,
        rating: 4.3,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1616353071588-708dcff912e2?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 4,
        name: "Wireless Mouse",
        category: "electronics",
        price: 24.99,
        originalPrice: null,
        rating: 4.2,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        badge: null
    },
    // Fashion
    {
        id: 5,
        name: "Classic Cotton T-Shirt",
        category: "fashion",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.4,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 6,
        name: "Denim Jacket",
        category: "fashion",
        price: 59.99,
        originalPrice: null,
        rating: 4.6,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 7,
        name: "Running Shoes",
        category: "fashion",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.7,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 8,
        name: "Leather Wallet",
        category: "fashion",
        price: 34.99,
        originalPrice: null,
        rating: 4.5,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
        badge: null
    },
    // Home & Living
    {
        id: 9,
        name: "LED Desk Lamp",
        category: "home",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.4,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 10,
        name: "Throw Pillow Set",
        category: "home",
        price: 24.99,
        originalPrice: null,
        rating: 4.3,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 11,
        name: "Coffee Maker",
        category: "home",
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.6,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 12,
        name: "Wall Clock",
        category: "home",
        price: 34.99,
        originalPrice: null,
        rating: 4.2,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop",
        badge: null
    },
    // Books
    {
        id: 13,
        name: "The Art of Coding",
        category: "books",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.8,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=400&fit=crop",
        badge: "Bestseller"
    },
    {
        id: 14,
        name: "Design Patterns",
        category: "books",
        price: 44.99,
        originalPrice: null,
        rating: 4.7,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 15,
        name: "Business Strategy",
        category: "books",
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.4,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 16,
        name: "Cookbook 2026",
        category: "books",
        price: 19.99,
        originalPrice: null,
        rating: 4.5,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop",
        badge: null
    },
    // Accessories
    {
        id: 17,
        name: "Phone Case Premium",
        category: "accessories",
        price: 14.99,
        originalPrice: 19.99,
        rating: 4.3,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 18,
        name: "Leather Belt Classic",
        category: "accessories",
        price: 12.99,
        originalPrice: null,
        rating: 4.5,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400&h=400&fit=crop",
        badge: null
    },
    {
        id: 19,
        name: "Sunglasses",
        category: "accessories",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.4,
        reviews: 123,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
        badge: "Sale"
    },
    {
        id: 20,
        name: "Backpack",
        category: "accessories",
        price: 39.99,
        originalPrice: null,
        rating: 4.6,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        badge: null
    }
];

// ========================================
// STATE MANAGEMENT
// ========================================
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Format price with currency
 */
function formatPrice(price) {
    return '$' + price.toFixed(2);
}

/**
 * Generate star rating HTML
 */
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}



/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Generate unique order number
 */
function generateOrderNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `#ORD-${year}-${random}`;
}

// ========================================
// PRODUCT FUNCTIONS
// ========================================

/**
 * Create product card HTML
 */
function createProductCard(product) {
    const discount = product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                ${discount ? `<span class="product-badge" style="left: auto; right: 10px; background: var(--color-green);">-${discount}%</span>` : ''}
                <button class="product-wishlist" onclick="toggleWishlist(${product.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">
                        ${formatPrice(product.price)}
                        ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
                    </span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Render products to a container
 */
function renderProducts(containerId, productList) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productList.length === 0) {
        container.innerHTML = '<p class="text-center" style="grid-column: 1/-1; padding: 40px; color: var(--text-secondary);">No products found.</p>';
        return;
    }

    container.innerHTML = productList.map(product => createProductCard(product)).join('');
}

/**
 * Load featured products on home page
 */
function loadFeaturedProducts() {
    const featured = products.slice(0, 8);
    renderProducts('featuredProducts', featured);
}

/**
 * Load all products on products page
 */
function loadAllProducts() {
    renderProducts('productsGrid', products);
}

/**
 * Load category products on categories page
 */
function loadCategoryProducts() {
    const categories = ['electronics', 'fashion', 'home', 'books', 'accessories'];
    
    categories.forEach(category => {
        const container = document.getElementById(`${category}Products`);
        if (container) {
            const categoryProducts = products.filter(p => p.category === category).slice(0, 4);
            renderProducts(`${category}Products`, categoryProducts);
        }
    });
}

/**
 * Filter products
 */
function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchInput = document.getElementById('searchInput');

    let filtered = [...products];

    // Category filter
    if (categoryFilter && categoryFilter.value !== 'all') {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    // Search filter
    if (searchInput && searchInput.value) {
        const search = searchInput.value.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(search) || 
            p.category.toLowerCase().includes(search)
        );
    }

    // Sort
    if (sortFilter) {
        switch (sortFilter.value) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
        }
    }

    renderProducts('productsGrid', filtered);
}

// ========================================
// CART FUNCTIONS
// ========================================

/**
 * Add product to cart
 */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

/**
 * Remove product from cart
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
    showToast('Item removed from cart');
}

/**
 * Update product quantity in cart
 */
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartCount();
    renderCart();
}

/**
 * Clear entire cart
 */
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartCount();
        renderCart();
        showToast('Cart cleared');
    }
}

/**
 * Save cart to localStorage
 */
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

/**
 * Update cart count in header
 */
function updateCartCount() {
    const countElements = document.querySelectorAll('#cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    countElements.forEach(el => {
        el.textContent = totalItems;
    });
}

/**
 * Calculate cart totals
 */
function calculateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.1;
    
    // Check for promo code
    let discount = 0;
    const promoCode = localStorage.getItem('promoCode');
    if (promoCode === 'SAVE10') {
        discount = subtotal * 0.1;
    }

    const total = subtotal + shipping + tax - discount;

    return { subtotal, shipping, tax, discount, total };
}

/**
 * Render cart items
 */
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartItemCount = document.getElementById('cartItemCount');
    
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartItemCount) cartItemCount.textContent = '0';
        updateCartSummary();
        return;
    }

    cartItemsContainer.style.display = 'flex';
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartItemCount) cartItemCount.textContent = cart.length;

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)}</p>
                <span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

/**
 * Update cart summary
 */
function updateCartSummary() {
    const totals = calculateCartTotals();

    const elements = {
        subtotal: document.getElementById('subtotal'),
        shipping: document.getElementById('shipping'),
        tax: document.getElementById('tax'),
        discount: document.getElementById('discount'),
        discountRow: document.getElementById('discountRow'),
        total: document.getElementById('total'),
        checkoutSubtotal: document.getElementById('checkoutSubtotal'),
        checkoutShipping: document.getElementById('checkoutShipping'),
        checkoutTax: document.getElementById('checkoutTax'),
        checkoutTotal: document.getElementById('checkoutTotal')
    };

    if (elements.subtotal) elements.subtotal.textContent = formatPrice(totals.subtotal);
    if (elements.shipping) elements.shipping.textContent = totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping);
    if (elements.tax) elements.tax.textContent = formatPrice(totals.tax);
    if (elements.total) elements.total.textContent = formatPrice(totals.total);

    if (elements.discountRow && elements.discount) {
        if (totals.discount > 0) {
            elements.discountRow.style.display = 'flex';
            elements.discount.textContent = '-' + formatPrice(totals.discount);
        } else {
            elements.discountRow.style.display = 'none';
        }
    }

    // Update checkout summary
    if (elements.checkoutSubtotal) elements.checkoutSubtotal.textContent = formatPrice(totals.subtotal);
    if (elements.checkoutShipping) elements.checkoutShipping.textContent = totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping);
    if (elements.checkoutTax) elements.checkoutTax.textContent = formatPrice(totals.tax);
    if (elements.checkoutTotal) elements.checkoutTotal.textContent = formatPrice(totals.total);
}

/**
 * Apply promo code
 */
function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    const promoMessage = document.getElementById('promoMessage');
    
    if (!promoInput || !promoMessage) return;

    const code = promoInput.value.trim().toUpperCase();
    
    if (code === 'SAVE10') {
        localStorage.setItem('promoCode', code);
        promoMessage.textContent = 'Promo code applied! 10% off';
        promoMessage.className = 'promo-message success';
        updateCartSummary();
        showToast('Promo code applied!');
    } else {
        localStorage.removeItem('promoCode');
        promoMessage.textContent = 'Invalid promo code';
        promoMessage.className = 'promo-message error';
        updateCartSummary();
    }
}

/**
 * Load recommended products
 */
function loadRecommendedProducts() {
    const recommended = products.filter(p => !cart.find(c => c.id === p.id)).slice(0, 4);
    renderProducts('recommendedProducts', recommended);
}

// ========================================
// CHECKOUT FUNCTIONS
// ========================================

let checkoutStep = 1;
let shippingInfo = {};
let paymentInfo = {};

/**
 * Go to specific checkout step
 */
function goToStep(step) {
    checkoutStep = step;
    
    // Update progress steps
    document.querySelectorAll('.progress-step').forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index + 1 < step) {
            el.classList.add('completed');
        } else if (index + 1 === step) {
            el.classList.add('active');
        }
    });

    // Show/hide steps
    document.querySelectorAll('.checkout-step').forEach((el, index) => {
        el.style.display = index + 1 === step ? 'block' : 'none';
    });

    // Update summary on review step
    if (step === 3) {
        updateReviewSection();
    }
}

/**
 * Update review section
 */
function updateReviewSection() {
    const reviewAddress = document.getElementById('reviewAddress');
    const reviewPayment = document.getElementById('reviewPayment');
    const reviewItems = document.getElementById('reviewItems');

    if (reviewAddress) {
        reviewAddress.innerHTML = `
            <p><strong>${shippingInfo.firstName} ${shippingInfo.lastName}</strong></p>
            <p>${shippingInfo.address}</p>
            <p>${shippingInfo.city}, ${shippingInfo.postalCode}</p>
            <p>${shippingInfo.country}</p>
            <p>${shippingInfo.phone}</p>
        `;
    }

    if (reviewPayment) {
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
        const methodText = paymentMethod ? paymentMethod.nextElementSibling.textContent.trim() : 'Credit Card';
        reviewPayment.innerHTML = `<p>${methodText}</p>`;
    }

    if (reviewItems) {
        reviewItems.innerHTML = cart.map(item => `
            <div class="review-item">
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: var(--radius-md); object-fit: cover;">
                <div class="review-item-info">
                    <h4>${item.name}</h4>
                    <p>Qty: ${item.quantity} x ${formatPrice(item.price)}</p>
                </div>
            </div>
        `).join('');
    }
}

/**
 * Place order
 */
function placeOrder() {
    const totals = calculateCartTotals();
    const order = {
        id: generateOrderNumber(),
        date: new Date().toISOString(),
        items: [...cart],
        shipping: shippingInfo,
        totals: totals,
        status: 'placed'
    };

    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    localStorage.removeItem('promoCode');

    // Update confirmation page
    document.getElementById('orderNumber').textContent = order.id;
    document.getElementById('orderDate').textContent = new Date().toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric' 
    });
    document.getElementById('orderTotal').textContent = formatPrice(totals.total);

    goToStep(4);
    showToast('Order placed successfully!');
}

// ========================================
// ACCOUNT FUNCTIONS
// ========================================

/**
 * Toggle between sign in and sign up forms
 */
function toggleAuthForms() {
    const signInBox = document.getElementById('signInBox');
    const signUpBox = document.getElementById('signUpBox');
    const userDashboard = document.getElementById('userDashboard');

    if (currentUser) {
        if (signInBox) signInBox.style.display = 'none';
        if (signUpBox) signUpBox.style.display = 'none';
        if (userDashboard) {
            userDashboard.style.display = 'grid';
            document.getElementById('userName').textContent = currentUser.name;
            document.getElementById('userEmail').textContent = currentUser.email;
            loadOrders();
        }
    } else {
        if (userDashboard) userDashboard.style.display = 'none';
    }
}

/**
 * Load user orders
 */
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="empty-state">No orders yet.</p>';
        return;
    }

    ordersList.innerHTML = orders.map(order => {
        const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
        return `
            <div class="order-card">
                <div class="order-header">
                    <span class="order-number">${order.id}</span>
                    <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                </div>
                <div class="order-details">
                    <span class="order-date">${new Date(order.date).toLocaleDateString()}</span>
                    <span class="order-items">${totalItems} item${totalItems > 1 ? 's' : ''}</span>
                    <span class="order-total">${formatPrice(order.totals.total)}</span>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Logout user
 */
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    toggleAuthForms();
    showToast('Logged out successfully');
}

/**
 * Toggle wishlist
 */
function toggleWishlist(productId) {
    showToast('Added to wishlist!');
}

// ========================================
// THEME FUNCTIONS
// ========================================

/**
 * Toggle dark/light mode
 */
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.innerHTML = newTheme === 'dark' 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    }
}

/**
 * Load saved theme
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.innerHTML = savedTheme === 'dark' 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    }
}

// ========================================
// FORM VALIDATION
// ========================================

/**
 * Validate email format
 */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate password strength
 */
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
}

// ========================================
// EVENT LISTENERS & INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Load theme
    loadTheme();
    
    // Update cart count
    updateCartCount();
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navbar = document.querySelector('.navbar');
    if (mobileMenuToggle && navbar) {
        mobileMenuToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }
    
    // Load page-specific content
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }
    
    if (document.getElementById('productsGrid')) {
        loadAllProducts();
        
        // Filter event listeners
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        const searchInput = document.getElementById('searchInput');
        
        if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
        if (sortFilter) sortFilter.addEventListener('change', filterProducts);
        if (searchInput) searchInput.addEventListener('input', filterProducts);
    }
    
    if (document.getElementById('electronicsProducts')) {
        loadCategoryProducts();
    }
    
    if (document.getElementById('cartItems')) {
        renderCart();
        
        // Clear cart button
        const clearCartBtn = document.getElementById('clearCart');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', clearCart);
        }
        
        // Apply promo code
        const applyPromoBtn = document.getElementById('applyPromo');
        if (applyPromoBtn) {
            applyPromoBtn.addEventListener('click', applyPromoCode);
        }
        
        // Load recommended products
        loadRecommendedProducts();
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;
            
            // Validation
            let isValid = true;
            
            if (name.length < 2) {
                document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
                isValid = false;
            } else {
                document.getElementById('nameError').textContent = '';
            }
            
            if (!isValidEmail(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email';
                isValid = false;
            } else {
                document.getElementById('emailError').textContent = '';
            }
            
            if (message.length < 10) {
                document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
                isValid = false;
            } else {
                document.getElementById('messageError').textContent = '';
            }
            
            if (isValid) {
                contactForm.style.display = 'none';
                document.getElementById('formSuccess').style.display = 'block';
                showToast('Message sent successfully!');
            }
        });
    }
    
    // Feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        const starRating = document.getElementById('starRating');
        const ratingValue = document.getElementById('ratingValue');
        
        if (starRating) {
            starRating.querySelectorAll('i').forEach(star => {
                star.addEventListener('click', function() {
                    const rating = this.dataset.rating;
                    ratingValue.value = rating;
                    
                    starRating.querySelectorAll('i').forEach((s, index) => {
                        if (index < rating) {
                            s.classList.remove('far');
                            s.classList.add('fas', 'active');
                        } else {
                            s.classList.remove('fas', 'active');
                            s.classList.add('far');
                        }
                    });
                });
            });
        }
        
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            feedbackForm.style.display = 'none';
            document.getElementById('feedbackSuccess').style.display = 'block';
            showToast('Thank you for your feedback!');
        });
    }
    
    // Account page
    if (document.getElementById('signInBox')) {
        toggleAuthForms();
        
        // Show sign up
        const showSignUp = document.getElementById('showSignUp');
        if (showSignUp) {
            showSignUp.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('signInBox').style.display = 'none';
                document.getElementById('signUpBox').style.display = 'block';
            });
        }
        
        // Show sign in
        const showSignIn = document.getElementById('showSignIn');
        if (showSignIn) {
            showSignIn.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('signUpBox').style.display = 'none';
                document.getElementById('signInBox').style.display = 'block';
            });
        }
        
        // Sign in form
        const signInForm = document.getElementById('signInForm');
        if (signInForm) {
            signInForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                // Simulate login
                currentUser = {
                    name: 'John Doe',
                    email: email
                };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                signInForm.style.display = 'none';
                document.getElementById('signInSuccess').style.display = 'block';
                
                setTimeout(() => {
                    toggleAuthForms();
                }, 1500);
                
                showToast('Welcome back!');
            });
        }
        
        // Sign up form
        const signUpForm = document.getElementById('signUpForm');
        if (signUpForm) {
            const registerPassword = document.getElementById('registerPassword');
            
            if (registerPassword) {
                registerPassword.addEventListener('input', function() {
                    const strength = checkPasswordStrength(this.value);
                    const strengthBar = document.querySelector('.strength-bar');
                    
                    strengthBar.classList.remove('weak', 'medium', 'strong');
                    if (strength <= 1) {
                        strengthBar.classList.add('weak');
                    } else if (strength <= 3) {
                        strengthBar.classList.add('medium');
                    } else {
                        strengthBar.classList.add('strong');
                    }
                });
            }
            
            signUpForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('registerName').value;
                const email = document.getElementById('registerEmail').value;
                const password = document.getElementById('registerPassword').value;
                const confirmPassword = document.getElementById('registerConfirmPassword').value;
                
                let isValid = true;
                
                if (name.length < 2) {
                    document.getElementById('registerNameError').textContent = 'Name must be at least 2 characters';
                    isValid = false;
                } else {
                    document.getElementById('registerNameError').textContent = '';
                }
                
                if (!isValidEmail(email)) {
                    document.getElementById('registerEmailError').textContent = 'Please enter a valid email';
                    isValid = false;
                } else {
                    document.getElementById('registerEmailError').textContent = '';
                }
                
                if (password.length < 8) {
                    document.getElementById('registerPasswordError').textContent = 'Password must be at least 8 characters';
                    isValid = false;
                } else {
                    document.getElementById('registerPasswordError').textContent = '';
                }
                
                if (password !== confirmPassword) {
                    document.getElementById('registerConfirmPasswordError').textContent = 'Passwords do not match';
                    isValid = false;
                } else {
                    document.getElementById('registerConfirmPasswordError').textContent = '';
                }
                
                if (isValid) {
                    currentUser = { name, email };
                    localStorage.setItem('currentUser', JSON.stringify(currentUser));
                    
                    signUpForm.style.display = 'none';
                    document.getElementById('signUpSuccess').style.display = 'block';
                    
                    setTimeout(() => {
                        toggleAuthForms();
                    }, 1500);
                    
                    showToast('Account created successfully!');
                }
            });
        }
        
        // Toggle password visibility
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', function() {
                const target = document.getElementById(this.dataset.target);
                if (target) {
                    target.type = target.type === 'password' ? 'text' : 'password';
                    this.querySelector('i').classList.toggle('fa-eye');
                    this.querySelector('i').classList.toggle('fa-eye-slash');
                }
            });
        });
        
        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        }
        
        // Dashboard tabs
        document.querySelectorAll('.dashboard-link[data-tab]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                document.querySelectorAll('.dashboard-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                const tab = this.dataset.tab;
                document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active'));
                document.getElementById(`${tab}Tab`).classList.add('active');
            });
        });
    }
    
    // Checkout page
    if (document.getElementById('step1')) {
        // Load checkout summary
        updateCartSummary();
        
        // Render summary items
        const summaryItems = document.getElementById('summaryItems');
        if (summaryItems) {
            summaryItems.innerHTML = cart.map(item => `
                <div class="summary-item">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: var(--radius-md); object-fit: cover;">
                    <div class="summary-item-info">
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity}</p>
                    </div>
                </div>
            `).join('');
        }
        
        // Shipping form
        const shippingForm = document.getElementById('shippingForm');
        if (shippingForm) {
            shippingForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                shippingInfo = {
                    firstName: document.getElementById('firstName').value,
                    lastName: document.getElementById('lastName').value,
                    email: document.getElementById('checkoutEmail').value,
                    phone: document.getElementById('phone').value,
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    postalCode: document.getElementById('postalCode').value,
                    country: document.getElementById('country').value
                };
                
                goToStep(2);
            });
        }
        
        // Back to shipping
        const backToShipping = document.getElementById('backToShipping');
        if (backToShipping) {
            backToShipping.addEventListener('click', () => goToStep(1));
        }
        
        // Payment form
        const paymentForm = document.getElementById('paymentForm');
        if (paymentForm) {
            paymentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                goToStep(3);
            });
        }
        
        // Payment method selection
        document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
            radio.addEventListener('change', function() {
                document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('active'));
                this.closest('.payment-method').classList.add('active');
            });
        });
        
        // Place order
        const placeOrderBtn = document.getElementById('placeOrderBtn');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', placeOrder);
        }
        
        // Card number formatting
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || '';
                e.target.value = formattedValue;
            });
        }
        
        // Expiry date formatting
        const expiryDate = document.getElementById('expiryDate');
        if (expiryDate) {
            expiryDate.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                }
                e.target.value = value;
            });
        }
    }
});

// ========================================
// GLOBAL FUNCTIONS (for onclick handlers)
// ========================================
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.toggleWishlist = toggleWishlist;
window.goToStep = goToStep;

/**
 * Scroll to categories section on home page
 */
function scrollToCategories() {
    const categoriesSection = document.getElementById('categories');
    if (categoriesSection) {
        categoriesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Expose scroll function globally
window.scrollToCategories = scrollToCategories;
