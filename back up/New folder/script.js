// Global variables
let cart = [];
let currentUser = null;
let products = [];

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

// User data (simulated database)
const users = [
    {
        email: "admin@aquaflow.com",
        password: "admin123",
        name: "Admin User",
        role: "admin"
    },
    {
        email: "customer@example.com",
        password: "customer123",
        name: "John Doe",
        role: "customer"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    products = productData;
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
        
        // Save user to localStorage for admin authentication
        localStorage.setItem('aquaflow-currentUser', JSON.stringify(user));
        
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('loginBtn').textContent = `Welcome, ${user.name}`;
        showNotification('Login successful!', 'success');
        
        if (user.role === 'admin') {
            // Redirect to admin dashboard
            window.location.href = 'admin.html';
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
        role: 'customer'
    };
    
    users.push(newUser);
    currentUser = newUser;
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('loginBtn').textContent = `Welcome, ${name}`;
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