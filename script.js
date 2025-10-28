// Global variables
let cart = [];
let currentUser = null;
let products = [];
let users = [
    {
        email: "admin@aquaflow.com",
        password: "admin123",
        name: "Admin User",
        phone: "+254 700 000 000",
        address: "123 Admin Street, Nairobi",
        role: "admin"
    },
    {
        email: "customer@example.com",
        password: "customer123",
        name: "John Doe",
        phone: "+254 700 123 456",
        address: "456 Customer Avenue, Mombasa",
        role: "customer"
    }
];
let orders = [];
let deliveries = [];
let customers = [];

// Product data
const productData = [
    {
        id: 1,
        name: "Pure Spring Water (5L)",
        description: "Natural spring water sourced from pristine mountain springs",
        price: 299,
        category: "bottled",
        image: "fas fa-tint",
        stock: 100
    },
    {
        id: 2,
        name: "Mineral Water (1L)",
        description: "Rich in essential minerals for optimal hydration",
        price: 149,
        category: "bottled",
        image: "fas fa-tint",
        stock: 150
    },
    {
        id: 3,
        name: "Distilled Water (500ml)",
        description: "Pure distilled water for laboratory and medical use",
        price: 99,
        category: "bottled",
        image: "fas fa-tint",
        stock: 200
    },
    {
        id: 4,
        name: "Water Dispenser (Hot & Cold)",
        description: "Premium water dispenser with hot and cold water options",
        price: 29999,
        category: "dispenser",
        image: "fas fa-tint",
        stock: 25
    },
    {
        id: 5,
        name: "Countertop Water Filter",
        description: "Advanced filtration system for clean drinking water",
        price: 8999,
        category: "dispenser",
        image: "fas fa-filter",
        stock: 50
    },
    {
        id: 6,
        name: "Water Bottle (Stainless Steel)",
        description: "Eco-friendly reusable water bottle",
        price: 2499,
        category: "accessories",
        image: "fas fa-wine-bottle",
        stock: 75
    },
    {
        id: 7,
        name: "Water Jug (2L)",
        description: "Large capacity water jug for family use",
        price: 1599,
        category: "accessories",
        image: "fas fa-wine-bottle",
        stock: 60
    },
    {
        id: 8,
        name: "Water Testing Kit",
        description: "Professional water quality testing kit",
        price: 4599,
        category: "accessories",
        image: "fas fa-vial",
        stock: 30
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load products from localStorage or use default products
    const savedProducts = localStorage.getItem('aquaflow-products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        products = productData;
        // Save default products to localStorage
        localStorage.setItem('aquaflow-products', JSON.stringify(products));
    }
    
    // Load users from localStorage or use default users
    const savedUsers = localStorage.getItem('aquaflow-users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        // Save default users to localStorage
        localStorage.setItem('aquaflow-users', JSON.stringify(users));
    }
    
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
    updateCartCount();
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Modal functionality
    const loginBtn = document.getElementById('loginBtn');
    const cartBtn = document.getElementById('cartBtn');
    const loginModal = document.getElementById('loginModal');
    const cartModal = document.getElementById('cartModal');
    const closeBtns = document.querySelectorAll('.close');

    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'block';
    });

    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.style.display = 'block';
        displayCart();
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            cartModal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Login/Register form handling
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.login-container').style.display = 'none';
        document.querySelector('.register-container').style.display = 'block';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.register-container').style.display = 'none';
        document.querySelector('.login-container').style.display = 'block';
    });

    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', handleContactForm);

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', handleCheckout);
}

// Load products
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = filter === 'all' ? products : products.filter(product => product.category === filter);
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <i class="${product.image}"></i>
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">KSH ${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${product.id})">-</button>
                    <input type="number" class="quantity-input" id="qty-${product.id}" value="1" min="1" max="${product.stock}">
                    <button class="quantity-btn" onclick="increaseQuantity(${product.id})">+</button>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    return card;
}

// Product filter functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('filter-btn')) {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        e.target.classList.add('active');
        // Load filtered products
        const filter = e.target.getAttribute('data-filter');
        loadProducts(filter);
    }
});

// Quantity controls
function increaseQuantity(productId) {
    const input = document.getElementById(`qty-${productId}`);
    const product = products.find(p => p.id === productId);
    if (input.value < product.stock) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQuantity(productId) {
    const input = document.getElementById(`qty-${productId}`);
    if (input.value > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
    
    if (quantity > product.stock) {
        alert('Sorry, not enough stock available!');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.image
        });
    }
    
    // Update stock
    product.stock -= quantity;
    
    // Save updated products to localStorage
    localStorage.setItem('aquaflow-products', JSON.stringify(products));
    
    saveCartToStorage();
    updateCartCount();
    displayCart();
    
    // Reset quantity input
    document.getElementById(`qty-${productId}`).value = 1;
    
    // Show success message
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    // Restore stock
    product.stock += item.quantity;
    
    // Save updated products to localStorage
    localStorage.setItem('aquaflow-products', JSON.stringify(products));
    
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    displayCart();
    
    showNotification('Product removed from cart!', 'info');
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const quantityDifference = newQuantity - item.quantity;
    
    if (product.stock - quantityDifference < 0) {
        alert('Sorry, not enough stock available!');
        return;
    }
    
    item.quantity = newQuantity;
    product.stock -= quantityDifference;
    
    // Save updated products to localStorage
    localStorage.setItem('aquaflow-products', JSON.stringify(products));
    
    saveCartToStorage();
    updateCartCount();
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-image">
                    <i class="${item.image}"></i>
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">KSH ${item.price.toLocaleString()}</div>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="btn btn-secondary" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total.toLocaleString();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Storage functions
function saveCartToStorage() {
    localStorage.setItem('aquaflow-cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('aquaflow-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// User authentication
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || e.target.querySelector('input[type="password"]').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        document.getElementById('loginModal').style.display = 'none';
        
        // Show profile dropdown instead of login button
        document.getElementById('loginBtn').parentElement.style.display = 'none';
        document.getElementById('profileDropdown').style.display = 'block';
        document.getElementById('userName').textContent = user.name;
        
        // Show admin panel link if user is admin
        if (user.role === 'admin') {
            document.getElementById('adminPanelLink').style.display = 'block';
        }
        
        // Save user to localStorage
        localStorage.setItem('aquaflow-currentUser', JSON.stringify(user));
        
        // Save all users to localStorage for admin access
        localStorage.setItem('aquaflow-users', JSON.stringify(users));
        
        showNotification('Login successful!', 'success');
        
        // If admin, show admin panel option
        if (user.role === 'admin') {
            showNotification('Admin access detected. Redirecting to admin dashboard...', 'success');
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1500);
        }
    } else {
        showNotification('Invalid email or password!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const phone = formData.get('phone') || e.target.querySelector('input[type="tel"]').value;
    const address = formData.get('address') || e.target.querySelector('textarea').value;
    const password = formData.get('password') || e.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = formData.get('confirmPassword') || e.target.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered!', 'error');
        return;
    }
    
    const newUser = {
        email: email,
        password: password,
        name: name,
        phone: phone,
        address: address,
        role: 'customer'
    };
    
    users.push(newUser);
    currentUser = newUser;
    document.getElementById('loginModal').style.display = 'none';
    
    // Show profile dropdown instead of login button
    document.getElementById('loginBtn').parentElement.style.display = 'none';
    document.getElementById('profileDropdown').style.display = 'block';
    document.getElementById('userName').textContent = name;
    
    // Save user to localStorage
    localStorage.setItem('aquaflow-currentUser', JSON.stringify(newUser));
    
    // Save all users to localStorage for admin access
    localStorage.setItem('aquaflow-users', JSON.stringify(users));
    
    showNotification('Registration successful!', 'success');
}

// Contact form handling
function handleContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    // Simulate sending message
    console.log('Contact form submitted:', { name, email, message });
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    e.target.reset();
}

// Checkout functionality
function handleCheckout() {
    if (!currentUser) {
        showNotification('Please login to checkout!', 'error');
        document.getElementById('loginModal').style.display = 'block';
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Simulate order processing
    const order = {
        id: 'ORD' + Date.now(),
        userId: currentUser.email,
        customerName: currentUser.name,
        items: [...cart],
        total: total,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        deliveryAddress: currentUser.address || '',
        phone: currentUser.phone || ''
    };
    
    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('aquaflow-orders') || '[]');
    orders.push(order);
    localStorage.setItem('aquaflow-orders', JSON.stringify(orders));
    
    console.log('Order placed:', order);
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
    displayCart();
    
    // Save updated products to localStorage
    localStorage.setItem('aquaflow-products', JSON.stringify(products));
    
    document.getElementById('cartModal').style.display = 'none';
    showNotification('Order placed successfully! Order ID: ' + order.id, 'success');
}

// Admin panel
function showAdminPanel() {
    // Redirect to admin dashboard instead of showing modal
    window.location.href = 'admin.html';
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 4000;
        animation: slideIn 0.3s ease;
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#28a745';
            break;
        case 'error':
            notification.style.background = '#dc3545';
            break;
        case 'warning':
            notification.style.background = '#ffc107';
            notification.style.color = '#333';
            break;
        default:
            notification.style.background = '#17a2b8';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Scroll functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToAbout() {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .admin-panel .admin-content {
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
    }
    
    .admin-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 1rem;
        margin: 2rem 0;
    }
    
    .stat-card {
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 10px;
        text-align: center;
    }
    
    .stat-card h3 {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }
    
    .stat-card p {
        color: #333;
        font-size: 1.5rem;
        font-weight: bold;
    }
`;
document.head.appendChild(style);

// Intercept checkout button to show confirmation modal
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.onclick = function(e) {
        e.preventDefault();
        showOrderConfirmModal();
    };
}

function showOrderConfirmModal() {
    if (!currentUser) {
        showNotification('Please login to checkout!', 'error');
        document.getElementById('loginModal').style.display = 'block';
        return;
    }
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    const modal = document.getElementById('orderConfirmModal');
    const details = document.getElementById('orderConfirmDetails');
    let customerInfo = `<h3>Customer Details</h3>
        <p><strong>Name:</strong> ${currentUser.name || ''}</p>
        <p><strong>Email:</strong> ${currentUser.email || ''}</p>
        <p><strong>Phone:</strong> ${currentUser.phone || ''}</p>
        <p><strong>Address:</strong> ${currentUser.address || ''}</p>`;
    let itemsList = cart.map(item => `<li>${item.name} x ${item.quantity} - KSH ${item.price.toLocaleString()}</li>`).join('');
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    details.innerHTML = `
        ${customerInfo}
        <h3 style="margin-top:1.5rem;">Order Items</h3>
        <ul style="margin-bottom:1rem;">${itemsList}</ul>
        <p><strong>Total:</strong> KSH ${total.toLocaleString()}</p>
    `;
    modal.style.display = 'block';
}

function closeOrderConfirmModal() {
    document.getElementById('orderConfirmModal').style.display = 'none';
}

// Confirm order button logic
const confirmOrderBtn = document.getElementById('confirmOrderBtn');
if (confirmOrderBtn) {
    confirmOrderBtn.onclick = function() {
        closeOrderConfirmModal();
        handleCheckout();
    };
}

function refreshStaff() {
    loadStaff();
    showNotification('Staff list refreshed', 'info');
}

// Profile Functions
function showProfile() {
    if (!currentUser) {
        showNotification('Please login first!', 'error');
        return;
    }
    
    // Load current user data into form
    document.getElementById('profileName').value = currentUser.name || '';
    document.getElementById('profileEmail').value = currentUser.email || '';
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileAddress').value = currentUser.address || '';
    
    // Show profile modal
    document.getElementById('profileModal').style.display = 'block';
    
    // Show profile info tab by default
    showProfileTab('info');
}

function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
}

function showProfileTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load orders if orders tab is selected
    if (tabName === 'orders') {
        loadUserOrders();
    }
}

function loadUserOrders() {
    if (!currentUser) return;
    
    const orders = JSON.parse(localStorage.getItem('aquaflow-orders') || '[]');
    const userOrders = orders.filter(order => order.userId === currentUser.email);
    
    const ordersList = document.getElementById('userOrdersList');
    
    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; color: #666;">No orders found.</p>';
        return;
    }
    
    ordersList.innerHTML = userOrders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <span class="order-id">${order.id}</span>
                <span class="order-status ${order.status}">${order.status.replace('_', ' ').toUpperCase()}</span>
            </div>
            <div class="order-details">
                <p><strong>Date:</strong> ${order.date}</p>
                <p><strong>Items:</strong> ${order.items.map(item => `${item.name} x${item.quantity}`).join(', ')}</p>
                <p><strong>Delivery Address:</strong> ${order.deliveryAddress || 'N/A'}</p>
            </div>
            <div class="order-total">Total: KSH ${order.total.toLocaleString()}</div>
        </div>
    `).join('');
}

function showOrders() {
    if (!currentUser) {
        showNotification('Please login first!', 'error');
        return;
    }
    
    showProfile();
    showProfileTab('orders');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('aquaflow-currentUser');
    document.getElementById('profileDropdown').style.display = 'none';
    document.getElementById('loginBtn').parentElement.style.display = 'block';
    document.getElementById('adminPanelLink').style.display = 'none';
    showNotification('Logged out successfully!', 'success');
    location.reload();
}

// Check if user is already logged in on page load
function checkLoggedInUser() {
    const savedUser = JSON.parse(localStorage.getItem('aquaflow-currentUser') || 'null');
    if (savedUser) {
        currentUser = savedUser;
        document.getElementById('loginBtn').parentElement.style.display = 'none';
        document.getElementById('profileDropdown').style.display = 'block';
        document.getElementById('userName').textContent = savedUser.name;
        
        // Show admin panel link if user is admin
        if (savedUser.role === 'admin') {
            document.getElementById('adminPanelLink').style.display = 'block';
        }
    }
}

// Profile form submission
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for profile forms
    const profileForm = document.getElementById('profileForm');
    const passwordForm = document.getElementById('passwordForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateProfile();
        });
    }
    
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            changePassword();
        });
    }
    
    // Check for logged in user
    checkLoggedInUser();
});

function updateProfile() {
    if (!currentUser) {
        showNotification('Please login first!', 'error');
        return;
    }
    
    const name = document.getElementById('profileName').value;
    const phone = document.getElementById('profilePhone').value;
    const address = document.getElementById('profileAddress').value;
    
    // Update current user
    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.address = address;
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
    }
    
    // Update localStorage
    localStorage.setItem('aquaflow-currentUser', JSON.stringify(currentUser));
    
    // Save all users to localStorage for admin access
    localStorage.setItem('aquaflow-users', JSON.stringify(users));
    
    // Update display name
    document.getElementById('userName').textContent = name;
    
    showNotification('Profile updated successfully!', 'success');
    closeProfileModal();
}

function changePassword() {
    if (!currentUser) {
        showNotification('Please login first!', 'error');
        return;
    }
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    // Validate current password
    if (currentPassword !== currentUser.password) {
        showNotification('Current password is incorrect!', 'error');
        return;
    }
    
    // Validate new password
    if (newPassword !== confirmNewPassword) {
        showNotification('New passwords do not match!', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showNotification('New password must be at least 6 characters long!', 'error');
        return;
    }
    
    // Update password
    currentUser.password = newPassword;
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
    }
    
    // Update localStorage
    localStorage.setItem('aquaflow-currentUser', JSON.stringify(currentUser));
    
    // Save all users to localStorage for admin access
    localStorage.setItem('aquaflow-users', JSON.stringify(users));
    
    // Clear form
    document.getElementById('passwordForm').reset();
    
    showNotification('Password changed successfully!', 'success');
    showProfileTab('info');
}

// Data persistence helper functions
function saveAllData() {
    localStorage.setItem('aquaflow-products', JSON.stringify(products));
    localStorage.setItem('aquaflow-users', JSON.stringify(users));
    localStorage.setItem('aquaflow-cart', JSON.stringify(cart));
    if (currentUser) {
        localStorage.setItem('aquaflow-currentUser', JSON.stringify(currentUser));
    }
}

function loadAllData() {
    // Load products
    const savedProducts = localStorage.getItem('aquaflow-products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    }
    
    // Load users
    const savedUsers = localStorage.getItem('aquaflow-users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    }
    
    // Load cart
    const savedCart = localStorage.getItem('aquaflow-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    // Load current user
    const savedUser = localStorage.getItem('aquaflow-currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

function clearAllData() {
    localStorage.removeItem('aquaflow-products');
    localStorage.removeItem('aquaflow-users');
    localStorage.removeItem('aquaflow-cart');
    localStorage.removeItem('aquaflow-currentUser');
    localStorage.removeItem('aquaflow-orders');
    
    // Reset variables
    products = productData;
    users = [
        {
            email: "admin@aquaflow.com",
            password: "admin123",
            name: "Admin User",
            phone: "+254 700 000 000",
            address: "123 Admin Street, Nairobi",
            role: "admin"
        },
        {
            email: "customer@example.com",
            password: "customer123",
            name: "John Doe",
            phone: "+254 700 123 456",
            address: "456 Customer Avenue, Mombasa",
            role: "customer"
        }
    ];
    cart = [];
    currentUser = null;
    
    // Save default data
    saveAllData();
    
    // Refresh the page
    location.reload();
}

// Add these functions to window for debugging
window.saveAllData = saveAllData;
window.loadAllData = loadAllData;
window.clearAllData = clearAllData; 

// Load from localStorage or use sample data
orders = JSON.parse(localStorage.getItem('aquaflow-orders') || '[]');
deliveries = JSON.parse(localStorage.getItem('aquaflow-deliveries') || '[]');
customers = JSON.parse(localStorage.getItem('aquaflow-customers') || '[]');
products = JSON.parse(localStorage.getItem('aquaflow-products') || '[]');

// If still empty, use sampleData
if (orders.length === 0 && typeof sampleData !== 'undefined') orders = sampleData.orders;
if (deliveries.length === 0 && typeof sampleData !== 'undefined') deliveries = sampleData.deliveries;