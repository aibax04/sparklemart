// Sample Product Data
const products = [
    {
        id: 1,
        name: "Organic Apples",
        category: "groceries",
        price: 2.99,
        originalPrice: 3.49,
        description: "Fresh organic apples from local farms. Crisp and delicious!",
        image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "Organic"
    },
    {
        id: 2,
        name: "Wireless Earbuds",
        category: "electronics",
        price: 59.99,
        originalPrice: 79.99,
        description: "Premium wireless earbuds with noise cancellation and 24hr battery life.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "Sale"
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        category: "clothing",
        price: 14.99,
        originalPrice: 19.99,
        description: "Comfortable 100% cotton t-shirt available in multiple colors.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "Popular"
    },
    {
        id: 4,
        name: "Notebook Set",
        category: "stationery",
        price: 8.49,
        originalPrice: 9.99,
        description: "Set of 3 premium quality notebooks with 120 pages each.",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "New"
    },
    {
        id: 5,
        name: "Whole Grain Bread",
        category: "groceries",
        price: 3.49,
        originalPrice: 3.99,
        description: "Freshly baked whole grain bread with no preservatives.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Smart Watch",
        category: "electronics",
        price: 129.99,
        originalPrice: 149.99,
        description: "Feature-packed smart watch with fitness tracking and notifications.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "Best Seller"
    },
    {
        id: 7,
        name: "Denim Jeans",
        category: "clothing",
        price: 39.99,
        originalPrice: 49.99,
        description: "Classic fit denim jeans with stretch for all-day comfort.",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Ballpoint Pens",
        category: "stationery",
        price: 5.99,
        originalPrice: 7.99,
        description: "Pack of 5 smooth-writing ballpoint pens in assorted colors.",
        image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 9,
        name: "Organic Milk",
        category: "groceries",
        price: 4.29,
        originalPrice: 4.99,
        description: "Fresh organic milk from grass-fed cows. 1 liter bottle.",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "Organic"
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 34.99,
        originalPrice: 49.99,
        description: "Portable Bluetooth speaker with 12hr battery life and rich sound.",
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 11,
        name: "Summer Dress",
        category: "clothing",
        price: 29.99,
        originalPrice: 39.99,
        description: "Lightweight summer dress with floral pattern. Perfect for warm days.",
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        badge: "New"
    },
    {
        id: 12,
        name: "Sticky Notes",
        category: "stationery",
        price: 2.49,
        originalPrice: 2.99,
        description: "Pack of 5 colorful sticky notes pads for reminders and notes.",
        image: "https://images.unsplash.com/photo-1591871937573-74dbba515c4c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const itemCount = document.getElementById('item-count');
const subtotal = document.getElementById('subtotal');
const tax = document.getElementById('tax');
const total = document.getElementById('total');
const searchInput = document.getElementById('search-input');
const categoryTabs = document.querySelectorAll('.category-tab');
const cashPayment = document.getElementById('cash-payment');
const upiPayment = document.getElementById('upi-payment');
const cashDetails = document.getElementById('cash-details');
const upiDetails = document.getElementById('upi-details');
const amountReceived = document.getElementById('amount-received');
const changeAmount = document.getElementById('change-amount');
const checkoutBtn = document.getElementById('checkout-btn');
const productModal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');
const currentTime = document.getElementById('current-time');
const confettiCanvas = document.getElementById('confetti-canvas');
const addToCartSound = document.getElementById('add-to-cart-sound');
const checkoutSound = document.getElementById('checkout-sound');

// Cart State
let cart = [];
let selectedPaymentMethod = 'cash';

// Initialize the app
function init() {
    renderProducts(products);
    setupEventListeners();
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000); // Update time every minute
}

// Render products to the grid
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;
        productCard.dataset.category = product.category;
        
        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<div class="product-badge">${product.badge}</div>`;
        }
        
        let originalPriceHTML = '';
        if (product.originalPrice) {
            originalPriceHTML = `<span class="original-price">₹${product.originalPrice.toFixed(2)}</span>`;
        }
        
        productCard.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${badgeHTML}
            </div>
            <div class="product-details">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-price">
                    <span>₹${product.price.toFixed(2)}</span>
                    ${originalPriceHTML}
                </div>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Product click to open modal
    productsGrid.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        if (productCard) {
            const productId = parseInt(productCard.dataset.id);
            const product = products.find(p => p.id === productId);
            if (product) {
                openProductModal(product);
            }
        }
    });
    
    // Add to cart buttons
    productsGrid.addEventListener('click', (e) => {
        const addToCartBtn = e.target.closest('.add-to-cart');
        if (addToCartBtn) {
            e.stopPropagation();
            const productId = parseInt(addToCartBtn.dataset.id);
            const product = products.find(p => p.id === productId);
            if (product) {
                addToCart(product, 1);
                createSparkles(e.clientX, e.clientY);
                playSound(addToCartSound);
            }
        }
    });
    
    // Search functionality
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) || 
            product.category.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });
    
    // Category tabs
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            if (category === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === category);
                renderProducts(filteredProducts);
            }
        });
    });
    
    // Payment method selection
    cashPayment.addEventListener('click', () => {
        selectPaymentMethod('cash');
    });
    
    upiPayment.addEventListener('click', () => {
        selectPaymentMethod('upi');
    });
    
    // Calculate change when amount received changes
    amountReceived.addEventListener('input', calculateChange);
    
    // Checkout button
    checkoutBtn.addEventListener('click', completeSale);
    
    // Close modal
    closeModal.addEventListener('click', closeProductModal);
    
    // Close modal when clicking outside
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });
    
    // Cart item quantity changes
    cartItems.addEventListener('click', (e) => {
        const minusBtn = e.target.closest('.minus');
        const plusBtn = e.target.closest('.plus');
        const removeBtn = e.target.closest('.remove-item');
        
        if (minusBtn || plusBtn || removeBtn) {
            const cartItemElement = e.target.closest('.cart-item');
            const productId = parseInt(cartItemElement.dataset.id);
            
            if (minusBtn) {
                updateCartItemQuantity(productId, -1);
            } else if (plusBtn) {
                updateCartItemQuantity(productId, 1);
            } else if (removeBtn) {
                removeFromCart(productId);
            }
        }
    });
}

// Open product modal
function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-product-img');
    const modalName = document.getElementById('modal-product-name');
    const modalCategory = document.getElementById('modal-product-category');
    const modalDescription = document.getElementById('modal-product-description');
    const modalPrice = document.getElementById('modal-product-price');
    const modalOriginalPrice = document.getElementById('modal-original-price');
    const modalBadge = document.getElementById('modal-product-badge');
    const modalAddToCart = document.getElementById('modal-add-to-cart');
    
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalName.textContent = product.name;
    modalCategory.textContent = product.category;
    modalDescription.textContent = product.description;
    modalPrice.textContent = `₹${product.price.toFixed(2)}`;
    
    if (product.originalPrice) {
        modalOriginalPrice.textContent = `₹${product.originalPrice.toFixed(2)}`;
        modalOriginalPrice.style.display = 'inline';
    } else {
        modalOriginalPrice.style.display = 'none';
    }
    
    if (product.badge) {
        modalBadge.textContent = product.badge;
        modalBadge.style.display = 'block';
    } else {
        modalBadge.style.display = 'none';
    }
    
    modalAddToCart.dataset.id = product.id;
    
    // Set up modal add to cart button
    modalAddToCart.onclick = () => {
        const quantity = parseInt(document.getElementById('modal-product-quantity').value);
        addToCart(product, quantity);
        closeProductModal();
        createSparkles(window.innerWidth / 2, window.innerHeight / 2);
        playSound(addToCartSound);
    };
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeProductModal() {
    productModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Add item to cart
function addToCart(product, quantity) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    updateCart();
    animateCartIcon();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity += change;
        
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update cart UI
function updateCart() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.dataset.id = item.id;
            
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">₹${item.price.toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus"><i class="fas fa-minus"></i></button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly>
                        <button class="quantity-btn plus"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
                <i class="fas fa-times remove-item"></i>
            `;
            
            cartItems.appendChild(cartItemElement);
        });
    }
    
    // Update cart summary
    const itemTotal = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxValue = subtotalValue * 0.05; // 5% tax
    const totalValue = subtotalValue + taxValue;
    
    itemCount.textContent = `${itemTotal} ${itemTotal === 1 ? 'item' : 'items'}`;
    subtotal.textContent = `₹${subtotalValue.toFixed(2)}`;
    tax.textContent = `₹${taxValue.toFixed(2)}`;
    total.textContent = `₹${totalValue.toFixed(2)}`;
    
    // Update change calculation if payment is cash
    if (selectedPaymentMethod === 'cash') {
        calculateChange();
    }
}

// Select payment method
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    if (method === 'cash') {
        cashPayment.classList.add('active');
        upiPayment.classList.remove('active');
        cashDetails.classList.remove('hidden');
        upiDetails.classList.add('hidden');
    } else {
        cashPayment.classList.remove('active');
        upiPayment.classList.add('active');
        cashDetails.classList.add('hidden');
        upiDetails.classList.remove('hidden');
    }
    
    // Pulse the checkout button for attention
    checkoutBtn.classList.add('pulse');
    setTimeout(() => {
        checkoutBtn.classList.remove('pulse');
    }, 2000);
}

// Calculate change for cash payment
function calculateChange() {
    if (selectedPaymentMethod === 'cash' && cart.length > 0) {
        const totalValue = parseFloat(total.textContent.replace('₹', ''));
        const amountReceivedValue = parseFloat(amountReceived.value) || 0;
        const change = amountReceivedValue - totalValue;
        
        if (change >= 0) {
            changeAmount.value = change.toFixed(2);
        } else {
            changeAmount.value = '0.00';
        }
    } else {
        changeAmount.value = '0.00';
    }
}

// Complete sale
function completeSale() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    if (selectedPaymentMethod === 'cash') {
        const totalValue = parseFloat(total.textContent.replace('₹', ''));
        const amountReceivedValue = parseFloat(amountReceived.value) || 0;
        
        if (amountReceivedValue < totalValue) {
            alert(`Please enter amount received of at least ₹${totalValue.toFixed(2)}`);
            return;
        }
    }
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>Sale Completed Successfully!</h3>
        <p>₹${total.textContent.replace('₹', '')} received via ${selectedPaymentMethod.toUpperCase()}</p>
    `;
    document.body.appendChild(successMessage);
    
    // Play checkout sound
    playSound(checkoutSound);
    
    // Trigger confetti effect
    triggerConfetti();
    
    // Clear cart after delay
    setTimeout(() => {
        cart = [];
        updateCart();
        amountReceived.value = '';
        changeAmount.value = '0.00';
        successMessage.remove();
    }, 3000);
}

// Update current time
function updateCurrentTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    currentTime.textContent = now.toLocaleDateString('en-US', options);
}

// Animate cart icon when adding items
function animateCartIcon() {
    const cartIcon = document.querySelector('.item-count');
    cartIcon.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Create sparkle effect
function createSparkles(x, y) {
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.backgroundColor = getRandomColor();
        document.body.appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }
}

// Get random color for sparkles
function getRandomColor() {
    const colors = ['#6c5ce7', '#fd79a8', '#00b894', '#fdcb6e', '#0984e3'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Trigger confetti effect
function triggerConfetti() {
    const canvas = confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const colors = ['#6c5ce7', '#fd79a8', '#00b894', '#fdcb6e', '#0984e3'];
    
    // Create particles
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * Math.PI * 2,
            rotation: Math.random() * 0.2 - 0.1,
            rotationSpeed: Math.random() * 0.01 - 0.005
        });
    }
    
    // Animate particles
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let stillActive = false;
        
        particles.forEach(particle => {
            particle.y += particle.speed;
            particle.x += Math.sin(particle.angle) * 1;
            particle.angle += particle.rotationSpeed;
            
            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.angle);
            ctx.fillStyle = particle.color;
            ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
            ctx.restore();
            
            if (particle.y < canvas.height) {
                stillActive = true;
            }
        });
        
        if (stillActive) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

// Play sound
function playSound(audioElement) {
    audioElement.currentTime = 0;
    audioElement.play();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);