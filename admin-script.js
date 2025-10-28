// Admin Dashboard JavaScript
let orders = [];
let deliveries = [];
let customers = [];
let staff = [];
let products = [];
let activities = [];

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuthentication();
    // Load orders from localStorage if available
    const storedOrders = JSON.parse(localStorage.getItem('aquaflow-orders') || 'null');
    if (storedOrders && Array.isArray(storedOrders) && storedOrders.length > 0) {
        orders = storedOrders;
    } else {
        orders = sampleData.orders;
    }
    initializeAdminDashboard();
});

function checkAdminAuthentication() {
    // Get user data from localStorage (set by main system)
    const currentUser = JSON.parse(localStorage.getItem('aquaflow-currentUser') || 'null');
    
    if (!currentUser || currentUser.role !== 'admin') {
        // Redirect to main page if not admin
        alert('Access denied. Admin privileges required.');
        window.location.href = 'index.html';
        return;
    }
    
    // Update admin name in the header
    document.getElementById('adminName').textContent = currentUser.name;
}

// Sample data for demonstration
const sampleData = {
    orders: [
        {
            id: "ORD001",
            customerId: "CUST001",
            customerName: "John Doe",
            items: [
                { name: "Pure Spring Water (5L)", quantity: 2, price: 299 },
                { name: "Mineral Water (1L)", quantity: 5, price: 149 }
            ],
            total: 1193,
            status: "active",
            date: "2024-01-15",
            deliveryAddress: "123 Main St, Nairobi",
            phone: "+254 700 123 456"
        },
        {
            id: "ORD002",
            customerId: "CUST002",
            customerName: "Jane Smith",
            items: [
                { name: "Water Dispenser (Hot & Cold)", quantity: 1, price: 29999 }
            ],
            total: 29999,
            status: "out_for_delivery",
            date: "2024-01-14",
            deliveryAddress: "456 Oak Ave, Mombasa",
            phone: "+254 700 789 012"
        },
        {
            id: "ORD003",
            customerId: "CUST003",
            customerName: "Mike Johnson",
            items: [
                { name: "Distilled Water (500ml)", quantity: 10, price: 99 }
            ],
            total: 990,
            status: "delivered",
            date: "2024-01-13",
            deliveryAddress: "789 Pine Rd, Kisumu",
            phone: "+254 700 345 678"
        }
    ],
    deliveries: [
        {
            id: "DEL001",
            orderId: "ORD002",
            driverId: "DRV001",
            driverName: "David Wilson",
            vehicle: "Toyota Hilux - KCA 123A",
            status: "in_transit",
            startTime: "2024-01-15T08:00:00",
            estimatedDelivery: "2024-01-15T14:00:00",
            currentLocation: "Mombasa CBD",
            progress: 65
        }
    ],
    customers: [
        {
            id: "CUST001",
            name: "John Mike",
            email: "john@example.com",
            phone: "+254 700 123 456",
            address: "123 Main St, Nairobi",
            orders: 5,
            totalSpent: 8500,
            status: "active",
            joinDate: "2025-10-11"
        },
        {
            id: "CUST002",
            name: "Jane Smith",
            email: "jane@example.com",
            phone: "+254 700 789 012",
            address: "456 Oak Ave, Mombasa",
            orders: 3,
            totalSpent: 45000,
            status: "premium",
            joinDate: "2024-11-15"
        },
        {
            id: "CUST003",
            name: "Mike Johnson",
            email: "mike@example.com",
            phone: "+254 700 345 678",
            address: "789 Pine Rd, Kisumu",
            orders: 8,
            totalSpent: 12000,
            status: "active",
            joinDate: "2023-10-20"
        }
    ],
    staff: [
        {
            id: "EMP001",
            name: "David Wilson",
            role: "Delivery Driver",
            email: "david@aquaflow.com",
            phone: "+254 700 111 111",
            status: "active",
            vehicle: "Toyota Hilux - KCA 123A",
            deliveries: 45
        },
        {
            id: "EMP002",
            name: "Sarah Kimani",
            role: "Customer Service",
            email: "sarah@aquaflow.com",
            phone: "+254 700 222 222",
            status: "active",
            vehicle: null,
            deliveries: 0
        },
        {
            id: "EMP003",
            name: "Peter Ochieng",
            role: "Warehouse Manager",
            email: "peter@aquaflow.com",
            phone: "+254 700 333 333",
            status: "active",
            vehicle: null,
            deliveries: 0
        }
    ],
    activities: [
        {
            id: 1,
            type: "order",
            message: "New order #ORD001 received from John Doe",
            time: "2024-01-15T10:30:00",
            icon: "fas fa-shopping-cart"
        },
        {
            id: 2,
            type: "delivery",
            message: "Delivery #DEL001 assigned to David Wilson",
            time: "2024-01-15T08:00:00",
            icon: "fas fa-truck"
        },
        {
            id: 3,
            type: "customer",
            message: "New customer registration: Jane Smith",
            time: "2024-01-14T15:45:00",
            icon: "fas fa-user-plus"
        },
        {
            id: 4,
            type: "inventory",
            message: "Low stock alert: Pure Spring Water (5L)",
            time: "2024-01-14T12:20:00",
            icon: "fas fa-exclamation-triangle"
        }
    ]
};

// Initialize admin dashboard
function initializeAdminDashboard() {
    // Load sample data
    deliveries = sampleData.deliveries;
    customers = sampleData.customers;
    staff = sampleData.staff;
    activities = sampleData.activities;
    
    // Load products from main system
    loadProductsFromMain();
    
    // Initialize dashboard
    updateDashboardStats();
    loadCharts();
    loadRecentActivity();
    
    // Load initial section
    showSection('dashboard');
    
    // Setup event listeners
    setupEventListeners();
    
    // Start real-time updates
    startRealTimeUpdates();
}

function loadProductsFromMain() {
    // Get products from localStorage or use default
    const savedProducts = localStorage.getItem('aquaflow-products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        // Use default products from main system
        products = [
            { id: 1, name: "Pure Spring Water (5L)", category: "bottled", stock: 100, price: 299 },
            { id: 2, name: "Mineral Water (1L)", category: "bottled", stock: 150, price: 149 },
            { id: 3, name: "Distilled Water (500ml)", category: "bottled", stock: 200, price: 99 },
            { id: 4, name: "Water Dispenser (Hot & Cold)", category: "dispenser", stock: 25, price: 29999 },
            { id: 5, name: "Countertop Water Filter", category: "dispenser", stock: 50, price: 8999 },
            { id: 6, name: "Water Bottle (Stainless Steel)", category: "accessories", stock: 75, price: 2499 },
            { id: 7, name: "Water Jug (2L)", category: "accessories", stock: 60, price: 1599 },
            { id: 8, name: "Water Testing Kit", category: "accessories", stock: 30, price: 4599 }
        ];
    }
}

function setupEventListeners() {
    // Modal close buttons
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        document.querySelectorAll('.modal').forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Settings forms
    document.getElementById('generalSettings').addEventListener('submit', saveGeneralSettings);
    document.getElementById('deliverySettings').addEventListener('submit', saveDeliverySettings);
    
    // Delivery form
    document.getElementById('deliveryForm').addEventListener('submit', handleDeliveryAssignment);
}

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all sidebar items
    document.querySelectorAll('.sidebar-menu li').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to sidebar item
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).parentElement.classList.add('active');
    
    // Load section-specific data
    switch(sectionId) {
        case 'orders':
            loadOrders();
            break;
        case 'deliveries':
            loadDeliveries();
            break;
        case 'inventory':
            loadInventory();
            break;
        case 'customers':
            loadCustomers();
            break;
        case 'staff':
            loadStaff();
            break;
        case 'reports':
            initializeReports();
            break;
    }
}

// Dashboard Functions
function updateDashboardStats() {
    const totalOrders = orders.length;
    const activeDeliveries = deliveries.filter(d => d.status === 'in_transit').length;
    const totalCustomers = customers.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('activeDeliveries').textContent = activeDeliveries;
    document.getElementById('totalCustomers').textContent = totalCustomers;
    document.getElementById('totalRevenue').textContent = totalRevenue.toLocaleString();
}

function loadCharts() {
    loadSalesChart();
    loadProductsChart();
}

function loadSalesChart() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    // Generate sample sales data for last 7 days
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        data.push(Math.floor(Math.random() * 50000) + 10000);
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Daily Sales (KSH)',
                data: data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'KSH ' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function loadProductsChart() {
    const ctx = document.getElementById('productsChart').getContext('2d');
    
    const productData = products.slice(0, 5).map(product => ({
        name: product.name,
        sales: Math.floor(Math.random() * 100) + 10
    }));
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: productData.map(p => p.name),
            datasets: [{
                data: productData.map(p => p.sales),
                backgroundColor: [
                    '#667eea',
                    '#764ba2',
                    '#f093fb',
                    '#f5576c',
                    '#4facfe'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function loadRecentActivity() {
    const activityList = document.getElementById('recentActivity');
    activityList.innerHTML = '';
    
    activities.slice(0, 5).forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.message}</h4>
                <p>${new Date(activity.time).toLocaleString()}</p>
            </div>
        `;
        activityList.appendChild(activityItem);
    });
}

// Orders Management
function loadOrders() {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.items.length} items</td>
            <td>KSH ${order.total.toLocaleString()}</td>
            <td><span class="status-badge status-${order.status}">${order.status.replace('_', ' ')}</span></td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-secondary" onclick="viewOrder('${order.id}')">View</button>
                <button class="btn btn-primary" onclick="updateOrderStatus('${order.id}')">Update</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterOrders() {
    const statusFilter = document.getElementById('orderStatusFilter').value;
    const dateFilter = document.getElementById('orderDateFilter').value;
    const searchFilter = document.getElementById('orderSearch').value.toLowerCase();
    
    let filteredOrders = orders;
    
    if (statusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === statusFilter);
    }
    
    if (dateFilter) {
        filteredOrders = filteredOrders.filter(order => order.date === dateFilter);
    }
    
    if (searchFilter) {
        filteredOrders = filteredOrders.filter(order => 
            order.id.toLowerCase().includes(searchFilter) ||
            order.customerName.toLowerCase().includes(searchFilter)
        );
    }
    
    // Update table with filtered results
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';
    
    filteredOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.items.length} items</td>
            <td>KSH ${order.total.toLocaleString()}</td>
            <td><span class="status-badge status-${order.status}">${order.status.replace('_', ' ')}</span></td>
            <td>${new Date(order.date).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-secondary" onclick="viewOrder('${order.id}')">View</button>
                <button class="btn btn-primary" onclick="updateOrderStatus('${order.id}')">Update</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const modal = document.getElementById('orderModal');
    const details = document.getElementById('orderDetails');
    
    details.innerHTML = `
        <div class="order-details">
            <h3>Order #${order.id}</h3>
            <div class="order-info">
                <p><strong>Customer:</strong> ${order.customerName}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Address:</strong> ${order.deliveryAddress}</p>
                <p><strong>Date:</strong> ${new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status.replace('_', ' ')}</span></p>
            </div>
            <div class="order-items">
                <h4>Items:</h4>
                <ul>
                    ${order.items.map(item => `
                        <li>${item.name} x ${item.quantity} - KSH ${item.price.toLocaleString()}</li>
                    `).join('')}
                </ul>
                <p><strong>Total:</strong> KSH ${order.total.toLocaleString()}</p>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function updateOrderStatus(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const statuses = ['pending', 'confirmed', 'processing', 'out_for_delivery', 'delivered', 'cancelled'];
    const newStatus = prompt(`Current status: ${order.status}\nNew status:`, order.status);
    
    if (newStatus && statuses.includes(newStatus)) {
        order.status = newStatus;
        loadOrders();
        updateDashboardStats();
        showNotification(`Order ${orderId} status updated to ${newStatus}`, 'success');
    }
}

// Delivery Management
function loadDeliveries() {
    const grid = document.getElementById('activeDeliveriesGrid');
    grid.innerHTML = '';
    
    deliveries.forEach(delivery => {
        const card = document.createElement('div');
        card.className = 'delivery-card';
        card.innerHTML = `
            <h4>Delivery #${delivery.id}</h4>
            <div class="delivery-info">
                <span><strong>Order:</strong> ${delivery.orderId}</span>
                <span><strong>Driver:</strong> ${delivery.driverName}</span>
                <span><strong>Vehicle:</strong> ${delivery.vehicle}</span>
                <span><strong>Status:</strong> ${delivery.status.replace('_', ' ')}</span>
                <span><strong>Progress:</strong> ${delivery.progress}%</span>
                <span><strong>Location:</strong> ${delivery.currentLocation}</span>
            </div>
            <div class="delivery-actions">
                <button class="btn btn-primary" onclick="trackDelivery('${delivery.id}')">Track</button>
                <button class="btn btn-secondary" onclick="updateDeliveryStatus('${delivery.id}')">Update</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function assignDelivery() {
    const modal = document.getElementById('deliveryModal');
    modal.style.display = 'block';
    
    // Populate driver dropdown
    const driverSelect = document.getElementById('deliveryDriver');
    driverSelect.innerHTML = '<option value="">Select Driver</option>';
    staff.filter(s => s.role === 'Delivery Driver').forEach(driver => {
        driverSelect.innerHTML += `<option value="${driver.id}">${driver.name}</option>`;
    });
    
    // Populate vehicle dropdown
    const vehicleSelect = document.getElementById('deliveryVehicle');
    vehicleSelect.innerHTML = '<option value="">Select Vehicle</option>';
    staff.filter(s => s.vehicle).forEach(driver => {
        vehicleSelect.innerHTML += `<option value="${driver.vehicle}">${driver.vehicle}</option>`;
    });
}

function handleDeliveryAssignment(e) {
    e.preventDefault();
    
    const orderId = document.getElementById('deliveryOrderId').value;
    const driverId = document.getElementById('deliveryDriver').value;
    const vehicle = document.getElementById('deliveryVehicle').value;
    const deliveryTime = document.getElementById('deliveryTime').value;
    
    if (!orderId || !driverId || !vehicle || !deliveryTime) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const driver = staff.find(s => s.id === driverId);
    if (!driver) {
        showNotification('Selected driver not found', 'error');
        return;
    }
    if (driver.status === 'inactive') {
        showNotification('Cannot assign work to an inactive employee!', 'error');
        return;
    }
    const newDelivery = {
        id: `DEL${Date.now()}`,
        orderId: orderId,
        driverId: driverId,
        driverName: driver.name,
        vehicle: vehicle,
        status: 'assigned',
        startTime: new Date().toISOString(),
        estimatedDelivery: deliveryTime,
        currentLocation: 'Warehouse',
        progress: 0
    };
    
    deliveries.push(newDelivery);
    document.getElementById('deliveryModal').style.display = 'none';
    document.getElementById('deliveryForm').reset();
    
    loadDeliveries();
    updateDashboardStats();
    showNotification('Delivery assigned successfully', 'success');
}

function trackDelivery(deliveryId) {
    const delivery = deliveries.find(d => d.id === deliveryId);
    if (!delivery) return;
    const modal = document.getElementById('deliveryModal');
    const form = document.getElementById('deliveryForm');
    // Hide the form and show delivery details
    form.style.display = 'none';
    const content = document.createElement('div');
    content.innerHTML = `
        <h3>Tracking Delivery #${delivery.id}</h3>
        <p><strong>Status:</strong> ${delivery.status.replace('_', ' ')}</p>
        <p><strong>Current Location:</strong> ${delivery.currentLocation}</p>
        <p><strong>Progress:</strong> ${delivery.progress}%</p>
        <p><strong>Driver:</strong> ${delivery.driverName}</p>
        <p><strong>Vehicle:</strong> ${delivery.vehicle}</p>
        <p><strong>Estimated Delivery:</strong> ${new Date(delivery.estimatedDelivery).toLocaleString()}</p>
        <button class="btn btn-secondary" onclick="closeDeliveryModal()">Close</button>
    `;
    // Remove previous content and add new
    const modalContent = modal.querySelector('.modal-content');
    modalContent.querySelectorAll('div:not(.form-group)').forEach(el => el.remove());
    modalContent.appendChild(content);
    modal.style.display = 'block';
}

function closeDeliveryModal() {
    const modal = document.getElementById('deliveryModal');
    const form = document.getElementById('deliveryForm');
    // Restore form display
    form.style.display = '';
    // Remove tracking content
    const modalContent = modal.querySelector('.modal-content');
    modalContent.querySelectorAll('div:not(.form-group)').forEach(el => el.remove());
    modal.style.display = 'none';
}

function updateDeliveryStatus(deliveryId) {
    const delivery = deliveries.find(d => d.id === deliveryId);
    if (!delivery) return;
    const statuses = ['assigned', 'in_transit', 'delivered', 'cancelled'];
    const newStatus = prompt(`Current status: ${delivery.status}\nEnter new status (${statuses.join(', ')}):`, delivery.status);
    if (newStatus && statuses.includes(newStatus)) {
        delivery.status = newStatus;
        let newProgress = delivery.progress;
        if (newStatus === 'in_transit') newProgress = 50;
        if (newStatus === 'delivered') newProgress = 100;
        if (newStatus === 'cancelled') newProgress = 0;
        const progressInput = prompt('Enter delivery progress (0-100):', newProgress);
        if (progressInput !== null && !isNaN(progressInput)) {
            delivery.progress = Math.max(0, Math.min(100, parseInt(progressInput)));
        }
        loadDeliveries();
        updateDashboardStats();
        showNotification(`Delivery ${deliveryId} updated to ${newStatus}`, 'success');
    }
}

// Inventory Management
function loadInventory() {
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = '';
    
    // Update inventory stats
    const lowStockCount = products.filter(p => p.stock < 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;
    const inventoryValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0);
    
    document.getElementById('lowStockCount').textContent = lowStockCount;
    document.getElementById('outOfStockCount').textContent = outOfStockCount;
    document.getElementById('inventoryValue').textContent = `KSH ${inventoryValue.toLocaleString()}`;
    
    products.forEach(product => {
        const status = product.stock === 0 ? 'out_of_stock' : 
                      product.stock < 10 ? 'low_stock' : 'in_stock';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td>KSH ${product.price.toLocaleString()}</td>
            <td><span class="status-badge status-${status}">${status.replace('_', ' ')}</span></td>
            <td>
                <button class="btn btn-secondary" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn btn-primary" onclick="updateStock(${product.id})">Update Stock</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateStock(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const newStock = prompt(`Current stock: ${product.stock}\nNew stock:`, product.stock);
    if (newStock !== null && !isNaN(newStock)) {
        product.stock = parseInt(newStock);
        loadInventory();
        showNotification(`Stock updated for ${product.name}`, 'success');
    }
}

// Customer Management
function loadCustomers() {
    // Load customers from main system (users who registered)
    const mainSystemUsers = JSON.parse(localStorage.getItem('aquaflow-currentUser') || 'null');
    const orders = JSON.parse(localStorage.getItem('aquaflow-orders') || '[]');
    
    // Get all registered users from the main system
    let registeredUsers = [];
    
    // Check if we have users in localStorage from main system
    const savedUsers = localStorage.getItem('aquaflow-users');
    if (savedUsers) {
        registeredUsers = JSON.parse(savedUsers);
    } else {
        // Use sample data if no users found
        registeredUsers = sampleData.customers;
    }
    
    // Calculate order statistics for each customer
    const customersWithStats = registeredUsers.map(user => {
        const userOrders = orders.filter(order => order.userId === user.email);
        const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
        
        return {
            id: user.id || 'CUST' + Math.random().toString(36).substr(2, 9),
            name: user.name,
            email: user.email,
            phone: user.phone || 'N/A',
            address: user.address || 'N/A',
            orders: userOrders.length,
            totalSpent: totalSpent,
            status: userOrders.length > 5 ? 'premium' : userOrders.length > 0 ? 'active' : 'inactive',
            joinDate: user.joinDate || new Date().toISOString().split('T')[0]
        };
    });
    
    customers = customersWithStats;
    
    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = '';
    
    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.address || 'N/A'}</td>
            <td>${customer.orders}</td>
            <td>KSH ${customer.totalSpent.toLocaleString()}</td>
            <td><span class="status-badge status-${customer.status}">${customer.status}</span></td>
            <td>
                <button class="btn btn-secondary" onclick="viewCustomer('${customer.id}')">View</button>
                <button class="btn btn-primary" onclick="editCustomer('${customer.id}')">Edit</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function viewCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) {
        showNotification('Customer not found!', 'error');
        return;
    }
    
    // Create customer details modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>Customer Details</h2>
            <div class="customer-details">
                <div class="detail-group">
                    <label>Name:</label>
                    <p>${customer.name}</p>
                </div>
                <div class="detail-group">
                    <label>Email:</label>
                    <p>${customer.email}</p>
                </div>
                <div class="detail-group">
                    <label>Phone:</label>
                    <p>${customer.phone}</p>
                </div>
                <div class="detail-group">
                    <label>Address:</label>
                    <p>${customer.address}</p>
                </div>
                <div class="detail-group">
                    <label>Total Orders:</label>
                    <p>${customer.orders}</p>
                </div>
                <div class="detail-group">
                    <label>Total Spent:</label>
                    <p>KSH ${customer.totalSpent.toLocaleString()}</p>
                </div>
                <div class="detail-group">
                    <label>Status:</label>
                    <p><span class="status-badge status-${customer.status}">${customer.status}</span></p>
                </div>
                <div class="detail-group">
                    <label>Join Date:</label>
                    <p>${customer.joinDate}</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function editCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) {
        showNotification('Customer not found!', 'error');
        return;
    }
    
    // Create edit customer modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>Edit Customer</h2>
            <form id="editCustomerForm">
                <input type="hidden" id="editCustomerId" value="${customer.id}">
                <div class="form-group">
                    <label for="editCustomerName">Name</label>
                    <input type="text" id="editCustomerName" value="${customer.name}" required>
                </div>
                <div class="form-group">
                    <label for="editCustomerEmail">Email</label>
                    <input type="email" id="editCustomerEmail" value="${customer.email}" required>
                </div>
                <div class="form-group">
                    <label for="editCustomerPhone">Phone</label>
                    <input type="tel" id="editCustomerPhone" value="${customer.phone}">
                </div>
                <div class="form-group">
                    <label for="editCustomerAddress">Address</label>
                    <textarea id="editCustomerAddress" rows="3">${customer.address}</textarea>
                </div>
                <div class="form-group">
                    <label for="editCustomerStatus">Status</label>
                    <select id="editCustomerStatus">
                        <option value="active" ${customer.status === 'active' ? 'selected' : ''}>Active</option>
                        <option value="inactive" ${customer.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                        <option value="premium" ${customer.status === 'premium' ? 'selected' : ''}>Premium</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add form submission handler
    const form = modal.querySelector('#editCustomerForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveCustomerChanges(customerId);
        modal.remove();
    });
}

function saveCustomerChanges(customerId) {
    const name = document.getElementById('editCustomerName').value;
    const email = document.getElementById('editCustomerEmail').value;
    const phone = document.getElementById('editCustomerPhone').value;
    const address = document.getElementById('editCustomerAddress').value;
    const status = document.getElementById('editCustomerStatus').value;
    
    // Update customer in the array
    const customerIndex = customers.findIndex(c => c.id === customerId);
    if (customerIndex !== -1) {
        customers[customerIndex] = {
            ...customers[customerIndex],
            name,
            email,
            phone,
            address,
            status
        };
    }
    
    // Update in localStorage if this is a registered user
    const savedUsers = JSON.parse(localStorage.getItem('aquaflow-users') || '[]');
    const userIndex = savedUsers.findIndex(u => u.email === email);
    if (userIndex !== -1) {
        savedUsers[userIndex] = {
            ...savedUsers[userIndex],
            name,
            phone,
            address
        };
        localStorage.setItem('aquaflow-users', JSON.stringify(savedUsers));
    }
    
    // Refresh the customers table
    loadCustomers();
    showNotification('Customer updated successfully!', 'success');
}

// Staff Management
function loadStaff() {
    // Load staff from localStorage if available
    const storedStaff = JSON.parse(localStorage.getItem('aquaflow-staff') || 'null');
    if (storedStaff && Array.isArray(storedStaff) && storedStaff.length > 0) {
        staff = storedStaff;
    }
    const grid = document.getElementById('staffGrid');
    grid.innerHTML = '';
    
    staff.forEach(member => {
        const card = document.createElement('div');
        card.className = 'staff-card';
        card.innerHTML = `
            <div class="staff-avatar">
                <i class="fas fa-user"></i>
            </div>
            <h4>${member.name}</h4>
            <p>${member.role}</p>
            <p>${member.email}</p>
            <p>${member.phone}</p>
            ${member.vehicle ? `<p><strong>Vehicle:</strong> ${member.vehicle}</p>` : ''}
            ${member.deliveries > 0 ? `<p><strong>Deliveries:</strong> ${member.deliveries}</p>` : ''}
            <span class="staff-status staff-${member.status}">${member.status}</span>
            <div style="margin-top:1rem;"><button class="btn btn-secondary" onclick="editStaff('${member.id}')">Edit</button></div>
        `;
        grid.appendChild(card);
    });
}

// Reports
function initializeReports() {
    // Set default dates
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
    
    document.getElementById('reportStartDate').value = lastMonth.toISOString().split('T')[0];
    document.getElementById('reportEndDate').value = today.toISOString().split('T')[0];
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const startDate = document.getElementById('reportStartDate').value;
    const endDate = document.getElementById('reportEndDate').value;
    
    const reportContent = document.getElementById('reportContent');
    
    switch(reportType) {
        case 'sales':
            generateSalesReport(startDate, endDate, reportContent);
            break;
        case 'delivery':
            generateDeliveryReport(startDate, endDate, reportContent);
            break;
        case 'customer':
            generateCustomerReport(reportContent);
            break;
        case 'inventory':
            generateInventoryReport(reportContent);
            break;
    }
}

function generateSalesReport(startDate, endDate, container) {
    const filteredOrders = orders.filter(order => 
        order.date >= startDate && order.date <= endDate
    );
    
    const totalSales = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = filteredOrders.length;
    
    container.innerHTML = `
        <h2>Sales Report (${startDate} to ${endDate})</h2>
        <div class="report-summary">
            <div class="report-stat">
                <h3>Total Sales</h3>
                <p>KSH ${totalSales.toLocaleString()}</p>
            </div>
            <div class="report-stat">
                <h3>Total Orders</h3>
                <p>${totalOrders}</p>
            </div>
            <div class="report-stat">
                <h3>Average Order Value</h3>
                <p>KSH ${totalOrders > 0 ? (totalSales / totalOrders).toFixed(2) : 0}</p>
            </div>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
                ${filteredOrders.map(order => `
                    <tr>
                        <td>${order.id}</td>
                        <td>${order.customerName}</td>
                        <td>KSH ${order.total.toLocaleString()}</td>
                        <td>${new Date(order.date).toLocaleDateString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Delivery Report
function generateDeliveryReport(startDate, endDate, container) {
    const filteredDeliveries = deliveries.filter(delivery => {
        const deliveryDate = delivery.startTime ? delivery.startTime.split('T')[0] : '';
        return deliveryDate >= startDate && deliveryDate <= endDate;
    });
    const totalDeliveries = filteredDeliveries.length;
    const inTransit = filteredDeliveries.filter(d => d.status === 'in_transit').length;
    const completed = filteredDeliveries.filter(d => d.status === 'delivered').length;

    container.innerHTML = `
        <h2>Delivery Report (${startDate} to ${endDate})</h2>
        <div class="report-summary">
            <div class="report-stat">
                <h3>Total Deliveries</h3>
                <p>${totalDeliveries}</p>
            </div>
            <div class="report-stat">
                <h3>In Transit</h3>
                <p>${inTransit}</p>
            </div>
            <div class="report-stat">
                <h3>Completed</h3>
                <p>${completed}</p>
            </div>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Delivery ID</th>
                    <th>Order ID</th>
                    <th>Driver</th>
                    <th>Status</th>
                    <th>Start Time</th>
                    <th>Estimated Delivery</th>
                </tr>
            </thead>
            <tbody>
                ${filteredDeliveries.map(delivery => `
                    <tr>
                        <td>${delivery.id}</td>
                        <td>${delivery.orderId}</td>
                        <td>${delivery.driverName || ''}</td>
                        <td>${delivery.status.replace('_', ' ')}</td>
                        <td>${delivery.startTime ? new Date(delivery.startTime).toLocaleString() : ''}</td>
                        <td>${delivery.estimatedDelivery ? new Date(delivery.estimatedDelivery).toLocaleString() : ''}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Customer Report
function generateCustomerReport(container) {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => c.status === 'active').length;
    const premiumCustomers = customers.filter(c => c.status === 'premium').length;
    const inactiveCustomers = customers.filter(c => c.status === 'inactive').length;

    container.innerHTML = `
        <h2>Customer Report</h2>
        <div class="report-summary">
            <div class="report-stat">
                <h3>Total Customers</h3>
                <p>${totalCustomers}</p>
            </div>
            <div class="report-stat">
                <h3>Active</h3>
                <p>${activeCustomers}</p>
            </div>
            <div class="report-stat">
                <h3>Premium</h3>
                <p>${premiumCustomers}</p>
            </div>
            <div class="report-stat">
                <h3>Inactive</h3>
                <p>${inactiveCustomers}</p>
            </div>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Orders</th>
                    <th>Total Spent</th>
                </tr>
            </thead>
            <tbody>
                ${customers.map(customer => `
                    <tr>
                        <td>${customer.name}</td>
                        <td>${customer.email}</td>
                        <td>${customer.phone}</td>
                        <td>${customer.status}</td>
                        <td>${customer.orders}</td>
                        <td>KSH ${customer.totalSpent.toLocaleString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Inventory Report
function generateInventoryReport(container) {
    const totalProducts = products.length;
    const lowStock = products.filter(p => p.stock !== undefined && p.stock <= 10).length;
    const outOfStock = products.filter(p => p.stock !== undefined && p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + ((p.stock || 0) * (p.price || 0)), 0);

    container.innerHTML = `
        <h2>Inventory Report</h2>
        <div class="report-summary">
            <div class="report-stat">
                <h3>Total Products</h3>
                <p>${totalProducts}</p>
            </div>
            <div class="report-stat">
                <h3>Low Stock (&le; 10)</h3>
                <p>${lowStock}</p>
            </div>
            <div class="report-stat">
                <h3>Out of Stock</h3>
                <p>${outOfStock}</p>
            </div>
            <div class="report-stat">
                <h3>Total Value</h3>
                <p>KSH ${totalValue.toLocaleString()}</p>
            </div>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Price (KSH)</th>
                </tr>
            </thead>
            <tbody>
                ${products.map(product => `
                    <tr>
                        <td>${product.name || ''}</td>
                        <td>${product.category || ''}</td>
                        <td>${product.stock !== undefined ? product.stock : ''}</td>
                        <td>${product.price !== undefined ? 'KSH ' + product.price.toLocaleString() : ''}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Settings
function saveGeneralSettings(e) {
    e.preventDefault();
    showNotification('General settings saved successfully', 'success');
}

function saveDeliverySettings(e) {
    e.preventDefault();
    showNotification('Delivery settings saved successfully', 'success');
}

// Utility Functions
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

function startRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateDashboardStats();
        loadRecentActivity();
    }, 30000);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear user data from localStorage
        localStorage.removeItem('aquaflow-currentUser');
        // Redirect to main page
        window.location.href = 'index.html';
    }
}

// Export functions
function exportOrders() {
    const csvContent = generateCSV(orders, ['id', 'customerName', 'total', 'status', 'date']);
    downloadCSV(csvContent, 'orders.csv');
}

function exportCustomers() {
    const csvContent = generateCSV(customers, ['name', 'email', 'phone', 'orders', 'totalSpent', 'status']);
    downloadCSV(csvContent, 'customers.csv');
}

function exportInventory() {
    const csvContent = generateCSV(products, ['name', 'category', 'stock', 'price']);
    downloadCSV(csvContent, 'inventory.csv');
}

function generateCSV(data, fields) {
    const headers = fields.join(',');
    const rows = data.map(item => fields.map(field => item[field]).join(','));
    return [headers, ...rows].join('\n');
}

function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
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
    
    .report-summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .report-stat {
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 10px;
        text-align: center;
    }
    
    .report-stat h3 {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }
    
    .report-stat p {
        color: #333;
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    .order-details {
        max-height: 400px;
        overflow-y: auto;
    }
    
    .order-info {
        margin-bottom: 1rem;
    }
    
    .order-info p {
        margin-bottom: 0.5rem;
    }
    
    .order-items ul {
        list-style: none;
        padding: 0;
    }
    
    .order-items li {
        padding: 0.5rem 0;
        border-bottom: 1px solid #eee;
    }
    
    .order-items li:last-child {
        border-bottom: none;
    }
`;
document.head.appendChild(style);

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    document.getElementById('editProductId').value = product.id;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductCategory').value = product.category;
    document.getElementById('editProductPrice').value = product.price;
    document.getElementById('editProductStock').value = product.stock;
    document.getElementById('editProductModal').style.display = 'block';
}

function closeEditProductModal() {
    document.getElementById('editProductModal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function() {
    const editProductForm = document.getElementById('editProductForm');
    if (editProductForm) {
        editProductForm.onsubmit = function(e) {
            e.preventDefault();
            const id = parseInt(document.getElementById('editProductId').value);
            const name = document.getElementById('editProductName').value;
            const category = document.getElementById('editProductCategory').value;
            const price = parseInt(document.getElementById('editProductPrice').value);
            const stock = parseInt(document.getElementById('editProductStock').value);
            const product = products.find(p => p.id === id);
            if (product) {
                product.name = name;
                product.category = category;
                product.price = price;
                product.stock = stock;
                // Save to localStorage if needed
                localStorage.setItem('aquaflow-products', JSON.stringify(products));
                loadInventory();
                closeEditProductModal();
                showNotification('Product updated successfully', 'success');
            }
        };
    }
});

function addStaff() {
    document.getElementById('addStaffModal').style.display = 'block';
    document.getElementById('addStaffForm').removeAttribute('data-edit-id');
    document.getElementById('addStaffForm').reset();
    document.querySelector('#addStaffForm button[type="submit"]').textContent = 'Add Staff';
}

function closeAddStaffModal() {
    document.getElementById('addStaffModal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function() {
    const addStaffForm = document.getElementById('addStaffForm');
    if (addStaffForm) {
        addStaffForm.onsubmit = function(e) {
            e.preventDefault();
            const name = document.getElementById('addStaffName').value;
            const role = document.getElementById('addStaffRole').value;
            const email = document.getElementById('addStaffEmail').value;
            const phone = document.getElementById('addStaffPhone').value;
            const vehicle = document.getElementById('addStaffVehicle').value;
            const status = document.getElementById('addStaffStatus').value;
            const editId = addStaffForm.getAttribute('data-edit-id');
            if (editId) {
                // Edit mode
                const member = staff.find(s => s.id === editId);
                if (member) {
                    member.name = name;
                    member.role = role;
                    member.email = email;
                    member.phone = phone;
                    member.vehicle = vehicle || null;
                    member.status = status;
                    // Save to localStorage
                    localStorage.setItem('aquaflow-staff', JSON.stringify(staff));
                    loadStaff();
                    closeAddStaffModal();
                    showNotification('Staff member updated successfully', 'success');
                    addStaffForm.removeAttribute('data-edit-id');
                    addStaffForm.reset();
                }
            } else {
                // Add mode
                const newStaff = {
                    id: 'EMP' + Date.now(),
                    name,
                    role,
                    email,
                    phone,
                    vehicle: vehicle || null,
                    status,
                    deliveries: 0
                };
                staff.push(newStaff);
                // Save to localStorage
                localStorage.setItem('aquaflow-staff', JSON.stringify(staff));
                loadStaff();
                closeAddStaffModal();
                showNotification('Staff member added successfully', 'success');
                addStaffForm.reset();
            }
        };
    }
});

function editStaff(staffId) {
    const member = staff.find(s => s.id === staffId);
    if (!member) return;
    document.getElementById('addStaffName').value = member.name;
    document.getElementById('addStaffRole').value = member.role;
    document.getElementById('addStaffEmail').value = member.email;
    document.getElementById('addStaffPhone').value = member.phone;
    document.getElementById('addStaffVehicle').value = member.vehicle || '';
    document.getElementById('addStaffStatus').value = member.status;
    document.getElementById('addStaffForm').setAttribute('data-edit-id', staffId);
    document.querySelector('#addStaffForm button[type="submit"]').textContent = 'Save';
    document.getElementById('addStaffModal').style.display = 'block';
}

function refreshStaff() {
    loadStaff();
    showNotification('Staff list refreshed', 'info');
} 