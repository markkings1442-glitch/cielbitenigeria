// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        category: 'Electronics',
        price: 129.99,
        originalPrice: 199.99,
        rating: 4.5,
        image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Sale',
        featured: true
    },
    {
        id: 2,
        name: 'Stylish Running Shoes',
        category: 'Sports',
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.8,
        image: 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Popular',
        featured: true
    },
    {
        id: 3,
        name: 'Organic Cotton T-Shirt',
        category: 'Fashion',
        price: 34.99,
        originalPrice: 49.99,
        rating: 4.3,
        image: 'https://images.pexels.com/photos/3622623/pexels-photo-3622623.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'New',
        featured: true
    },
    {
        id: 4,
        name: 'Stainless Steel Water Bottle',
        category: 'Kitchen',
        price: 24.99,
        originalPrice: 39.99,
        rating: 4.6,
        image: 'https://images.pexels.com/photos/3407399/pexels-photo-3407399.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Best Seller',
        featured: false
    },
    {
        id: 5,
        name: 'Modern Desk Lamp',
        category: 'Home & Garden',
        price: 45.99,
        originalPrice: 79.99,
        rating: 4.4,
        image: 'https://images.pexels.com/photos/2732499/pexels-photo-2732499.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Sale',
        featured: true
    },
    {
        id: 6,
        name: 'Best-Selling Novel Collection',
        category: 'Books',
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.7,
        image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Popular',
        featured: false
    },
    {
        id: 7,
        name: 'Portable Bluetooth Speaker',
        category: 'Electronics',
        price: 59.99,
        originalPrice: 99.99,
        rating: 4.5,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Hot Deal',
        featured: true
    },
    {
        id: 8,
        name: 'Yoga Mat Premium',
        category: 'Sports',
        price: 39.99,
        originalPrice: 59.99,
        rating: 4.8,
        image: 'https://images.pexels.com/photos/4547571/pexels-photo-4547571.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Best Seller',
        featured: true
    },
    {
        id: 9,
        name: 'Designer Sunglasses',
        category: 'Fashion',
        price: 74.99,
        originalPrice: 119.99,
        rating: 4.6,
        image: 'https://images.pexels.com/photos/3407399/pexels-photo-3407399.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'New',
        featured: false
    },
    {
        id: 10,
        name: '4K Webcam',
        category: 'Electronics',
        price: 119.99,
        originalPrice: 179.99,
        rating: 4.7,
        image: 'https://images.pexels.com/photos/1114897/pexels-photo-1114897.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Hot Deal',
        featured: true
    },
    {
        id: 11,
        name: 'Kitchen Knife Set',
        category: 'Kitchen',
        price: 54.99,
        originalPrice: 89.99,
        rating: 4.4,
        image: 'https://images.pexels.com/photos/3310314/pexels-photo-3310314.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'Popular',
        featured: false
    },
    {
        id: 12,
        name: 'Indoor Plant Pot',
        category: 'Home & Garden',
        price: 29.99,
        originalPrice: 49.99,
        rating: 4.5,
        image: 'https://images.pexels.com/photos/2531552/pexels-photo-2531552.jpeg?auto=compress&cs=tinysrgb&w=600',
        badge: 'New',
        featured: true
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================
const state = {
    cart: [],
    wishlist: [],
    currentSlide: 0
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(value);
}

function getDiscountPercentage(original, current) {
    return Math.round(((original - current) / original) * 100);
}

// ============================================
// PRODUCT CARD RENDERING
// ============================================
function createProductCard(product) {
    const discount = getDiscountPercentage(product.originalPrice, product.price);
    const isInWishlist = state.wishlist.some(item => item.id === product.id);
    const wishlistIcon = isInWishlist ? '❤️' : '🤍';

    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge ${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</div>
                <button class="wishlist-btn" onclick="toggleWishlist(${product.id})">${wishlistIcon}</button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span>⭐ ${product.rating}</span>
                    <span>(${Math.floor(Math.random() * 500) + 50} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    <span class="original-price">${formatCurrency(product.originalPrice)}</span>
                    <span class="discount-badge">-${discount}%</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="quick-view-btn" onclick="viewProduct(${product.id})">Quick View</button>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// RENDER PRODUCTS
// ============================================
function renderFeaturedProducts() {
    const featured = products.filter(p => p.featured).slice(0, 6);
    const container = document.getElementById('featuredProducts');
    if (container) {
        container.innerHTML = featured.map(p => createProductCard(p)).join('');
    }
}

function renderDealsProducts() {
    const deals = products.filter(p => p.originalPrice - p.price > 30).slice(0, 6);
    const container = document.getElementById('dealsProducts');
    if (container) {
        container.innerHTML = deals.map(p => createProductCard(p)).join('');
    }
}

function renderTrendingProducts() {
    const trending = products.sort(() => 0.5 - Math.random()).slice(0, 6);
    const container = document.getElementById('trendingProducts');
    if (container) {
        container.innerHTML = trending.map(p => createProductCard(p)).join('');
    }
}

// ============================================
// CART FUNCTIONALITY
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = state.cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = itemCount;

    if (state.cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Your cart is empty</p>';
        totalPrice.textContent = '$0.00';
        return;
    }

    const cartHTML = state.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)} x ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>
    `).join('');

    cartItems.innerHTML = cartHTML;

    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = formatCurrency(total);
}

// ============================================
// WISHLIST FUNCTIONALITY
// ============================================
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = state.wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        state.wishlist.splice(index, 1);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        state.wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }

    updateWishlistUI();
}

function updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlistCount');
    wishlistCount.textContent = state.wishlist.length;
}

// ============================================
// CART SIDEBAR
// ============================================
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');

    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

document.getElementById('cartIcon').addEventListener('click', toggleCart);
document.getElementById('closeCart').addEventListener('click', toggleCart);
document.getElementById('cartOverlay').addEventListener('click', toggleCart);

// ============================================
// HERO CAROUSEL
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    slides[n].classList.add('active');
    indicators[n].classList.add('active');
    state.currentSlide = n;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (document.getElementById('nextSlide')) {
    document.getElementById('nextSlide').addEventListener('click', nextSlide);
    document.getElementById('prevSlide').addEventListener('click', prevSlide);

    // Auto-rotate carousel
    setInterval(nextSlide, 6000);

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// ============================================
// PRODUCT MODAL
// ============================================
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    const discount = getDiscountPercentage(product.originalPrice, product.price);

    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('productModal');

    modalBody.innerHTML = `
        <div class="product-image-large">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 8px;">
        </div>
        <div class="product-details">
            <div class="product-category">${product.category}</div>
            <h2 style="font-size: 28px; margin: 15px 0; line-height: 1.3;">${product.name}</h2>
            <div class="product-rating" style="margin: 15px 0; font-size: 16px;">
                <span>⭐ ${product.rating}</span>
                <span>(${Math.floor(Math.random() * 500) + 50} reviews)</span>
            </div>
            <div style="display: flex; align-items: center; gap: 15px; margin: 20px 0; font-size: 20px;">
                <span class="current-price">${formatCurrency(product.price)}</span>
                <span class="original-price">${formatCurrency(product.originalPrice)}</span>
                <span class="discount-badge" style="font-size: 16px;">-${discount}%</span>
            </div>
            <div style="background: #f0f0f0; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h4 style="margin-bottom: 10px;">Product Description</h4>
                <p style="color: #666; line-height: 1.6; margin: 0;">
                    Premium quality product designed to meet your needs. Fast shipping, authentic guarantee, and 30-day money-back guarantee.
                </p>
            </div>
            <div style="display: flex; gap: 10px; margin: 20px 0;">
                <button class="cta-button primary" onclick="addToCart(${product.id}); document.getElementById('closeModal').click();" style="flex: 1; padding: 14px;">Add to Cart</button>
                <button class="cta-button secondary" onclick="toggleWishlist(${product.id})" style="flex: 1; padding: 14px;">Add to Wishlist</button>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('productModal').classList.remove('active');
});

document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
        document.getElementById('productModal').classList.remove('active');
    }
});

// ============================================
// HAMBURGER MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
    );

    // Render filtered products
    if (filtered.length > 0) {
        showNotification(`Found ${filtered.length} products matching "${searchTerm}"`);
    } else {
        showNotification('No products found');
    }
});

// ============================================
// NEWSLETTER SUBSCRIPTION
// ============================================
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    showNotification(`Successfully subscribed with ${email}!`);
    e.target.reset();
});

// ============================================
// NOTIFICATIONS
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderDealsProducts();
    renderTrendingProducts();
    updateCartUI();
    updateWishlistUI();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const element = document.querySelector(href);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Animation styles injection
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);
