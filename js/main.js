// ========== COMPLETE PRODUCTS DATABASE WITH CORRECT PATHS FOR ALL PAGES ==========
// Using relative paths that work from both root and pages folder

const products = [
    // From your clothing.html
    { id: 201, name: "Premium Cotton T-Shirt", price: 1299, originalPrice: 2599, image: "../images/Polo/4MST2226-03_2.png", category: "tshirts", rating: 4.5 },
    { id: 202, name: "Oxford Formal Shirt", price: 2199, originalPrice: 4399, image: "../images/Shirts/s7.png", category: "shirts", rating: 4.6 },
    { id: 203, name: "Slim Fit Jeans", price: 2499, originalPrice: 4999, image: "../images/Jeans/88faf7c2b1fb55ea9945d58712023f07.png", category: "jeans", rating: 4.7 },
    { id: 204, name: "Cotton Hoodie", price: 1999, originalPrice: 3999, image: "../images/Jackets/j5.png", category: "hoodies", rating: 4.4 },
    { id: 205, name: "Leather Jacket", price: 5999, originalPrice: 11999, image: "../images/Jackets/j9.png", category: "jackets", rating: 4.8 },
    { id: 206, name: "Navy Blue Blazer", price: 6999, originalPrice: 13999, image: "../images/Jackets/j10.png", category: "blazers", rating: 4.9 },
    { id: 207, name: "Cargo Shorts", price: 1499, originalPrice: 2999, image: "../images/Jeans/Snitch_April22_0024-11.png", category: "shorts", rating: 4.3 },
    { id: 208, name: "Polo T-Shirt", price: 1599, originalPrice: 3199, image: "../images/Polo/3ab566c63dc5b0d037951f6f7e824b83.png", category: "tshirts", rating: 4.5 },
    { id: 209, name: "Linen Shirt", price: 2399, originalPrice: 4799, image: "../images/Shirts/s6.png", category: "shirts", rating: 4.7 },
    { id: 210, name: "Jogger Pants", price: 1799, originalPrice: 3599, image: "../images/Jeans/88faf7c2b1fb55ea9945d58712023f07.png", category: "jeans", rating: 4.4 },
    { id: 211, name: "Denim Jacket", price: 3499, originalPrice: 6999, image: "../images/Jackets/j7.png", category: "jackets", rating: 4.6 },
    { id: 212, name: "Jeans Pants", price: 1899, originalPrice: 3799, image: "../images/Jeans/4je042-02_1.png", category: "tshirts", rating: 4.5 },
    
    // From your footwear.html
    { id: 301, name: "White Leather Sneakers", price: 3499, originalPrice: 6999, image: "../images/footwear/4msh0119-02_5.png", category: "footwear", rating: 4.7 },
    { id: 302, name: "Brown Formal Shoes", price: 3999, originalPrice: 7999, image: "../images/footwear/01_d9fee154-1586-40fc-8de0-cc41aca70bad.png", category: "footwear", rating: 4.8 },
    { id: 303, name: "Canvas Casual Shoes", price: 1999, originalPrice: 3999, image: "../images/footwear/1_3af98b7e-ddb2-4e8d-abcf-4d4cf5f9c6b6.png", category: "footwear", rating: 4.5 },
    { id: 304, name: "Running Sports Shoes", price: 4499, originalPrice: 8999, image: "../images/footwear/4msh0122-02_2.png", category: "footwear", rating: 4.6 },
    { id: 305, name: "Leather Sandals", price: 1499, originalPrice: 2999, image: "../images/footwear/4msh0137-02_2.png", category: "footwear", rating: 4.4 },
    { id: 306, name: "Brown Leather Boots", price: 5499, originalPrice: 10999, image: "../images/footwear/freepik__create-a-exact-composition-like-the-reference-img1__43851.png", category: "footwear", rating: 4.9 },
    { id: 307, name: "Black Formal Shoes", price: 3799, originalPrice: 7599, image: "../images/footwear/freepik__create-a-exact-composition-like-the-reference-img3__43859.png", category: "footwear", rating: 4.7 },
    { id: 308, name: "High Top Sneakers", price: 3999, originalPrice: 7999, image: "../images/footwear/sh0120-02_1.png", category: "footwear", rating: 4.6 },
    { id: 309, name: "Slip-on Loafers", price: 2499, originalPrice: 4999, image: "../images/footwear/sh0120-02_1.png", category: "footwear", rating: 4.5 },
    { id: 310, name: "Training Shoes", price: 3299, originalPrice: 6599, image: "../images/footwear/sh0124-01_1.png", category: "footwear", rating: 4.6 },
    { id: 311, name: "Flip Flops", price: 699, originalPrice: 1399, image: "../images/footwear/sh0169-01-43_1_a8fe9792-8ac5-4430-8e0a-721b7a8b516a.png", category: "footwear", rating: 4.3 },
    { id: 312, name: "Winter Boots", price: 6499, originalPrice: 12999, image: "../images/footwear/4msh0119-02_5.png", category: "footwear", rating: 4.8 },
    
    // From your accessories.html (using online images - these work everywhere)
    { id: 401, name: "Analog Leather Watch", price: 3999, originalPrice: 7999, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500", category: "accessories", rating: 4.8 },
    { id: 402, name: "Genuine Leather Belt", price: 1299, originalPrice: 2599, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=500", category: "accessories", rating: 4.5 },
    { id: 403, name: "RFID Blocking Wallet", price: 1899, originalPrice: 3799, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500", category: "accessories", rating: 4.6 },
    { id: 404, name: "Leather Messenger Bag", price: 4999, originalPrice: 9999, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", category: "accessories", rating: 4.7 },
    { id: 405, name: "Aviator Sunglasses", price: 2499, originalPrice: 4999, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500", category: "accessories", rating: 4.8 },
    { id: 406, name: "Cotton Cap", price: 699, originalPrice: 1399, image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500", category: "accessories", rating: 4.4 },
    { id: 407, name: "Silk Tie Set", price: 1499, originalPrice: 2999, image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=500", category: "accessories", rating: 4.5 },
    
    // From your jackets.html
    { id: 1001, name: "Classic Black Leather Jacket", price: 5999, originalPrice: 11999, image: "../images/Jackets/j2.png", category: "jackets", rating: 4.8 },
    { id: 1002, name: "Blue Denim Jacket", price: 3499, originalPrice: 6999, image: "../images/Jackets/j3.png", category: "jackets", rating: 4.6 },
    { id: 1003, name: "Brown Bomber Jacket", price: 4299, originalPrice: 8599, image: "../images/Jackets/j4.png", category: "jackets", rating: 4.7 },
    { id: 1004, name: "Black Puffer Jacket", price: 4999, originalPrice: 9999, image: "../images/Jackets/j5.png", category: "jackets", rating: 4.9 },
    { id: 1005, name: "Navy Hooded Jacket", price: 3799, originalPrice: 7599, image: "../images/Jackets/j6.png", category: "jackets", rating: 4.5 },
    { id: 1006, name: "Light Wash Trucker Jacket", price: 3999, originalPrice: 7999, image: "../images/Jackets/j7.png", category: "jackets", rating: 4.6 },
    { id: 1007, name: "Gray Wool Coat", price: 6999, originalPrice: 13999, image: "../images/Jackets/j8.png", category: "jackets", rating: 4.8 },
    { id: 1008, name: "Green Rain Jacket", price: 2999, originalPrice: 5999, image: "../images/Jackets/j9.png", category: "jackets", rating: 4.4 },
    
    // From your jeans.html
    { id: 801, name: "Slim Fit Blue Jeans", price: 2499, originalPrice: 4999, image: "../images/Jeans/1_0bb6dd2e-c805-472f-a6d0-330ab1f77e4c.png", category: "jeans", rating: 4.6 },
    { id: 802, name: "Regular Fit Black Jeans", price: 2299, originalPrice: 4599, image: "../images/Jeans/4je039-02_1.png", category: "jeans", rating: 4.5 },
    { id: 803, name: "Skinny Fit Light Blue Jeans", price: 2699, originalPrice: 5399, image: "../images/Jeans/4je039-02_1.png", category: "jeans", rating: 4.4 },
    { id: 804, name: "Relaxed Fit Grey Jeans", price: 2199, originalPrice: 4399, image: "../images/Jeans/4je042-02_1.png", category: "jeans", rating: 4.3 },
    { id: 805, name: "Bootcut Dark Wash Jeans", price: 2799, originalPrice: 5599, image: "../images/Jeans/4MSD2639-02-3222.png", category: "jeans", rating: 4.7 },
    { id: 806, name: "Tapered Fit Distressed Jeans", price: 2899, originalPrice: 5799, image: "../images/Jeans/4MSD3582-03-325950.png", category: "jeans", rating: 4.8 },
    { id: 807, name: "Slim Fit White Jeans", price: 2399, originalPrice: 4799, image: "../images/Jeans/88faf7c2b1fb55ea9945d58712023f07.png", category: "jeans", rating: 4.5 },
    { id: 808, name: "Regular Fit Ripped Jeans", price: 2599, originalPrice: 5199, image: "../images/Jeans/Snitch_April22_0024-11.png", category: "jeans", rating: 4.6 },
    
    // From your new-arrivals.html
    { id: 101, name: "Premium Cotton Oversized T-Shirt", price: 1499, originalPrice: 2999, image: "../images/Shirts/s7.png", category: "tshirts", badge: "New", rating: 4.8 },
    { id: 102, name: "Linen Blend Summer Shirt", price: 2299, originalPrice: 4599, image: "../images/Shirts/s8.png", category: "shirts", badge: "New", rating: 4.7 },
    { id: 103, name: "Slim Fit Chino Pants", price: 2799, originalPrice: 5599, image: "../images/Polo/3ab566c63dc5b0d037951f6f7e824b83.png", category: "jeans", badge: "New", rating: 4.6 },
    { id: 104, name: "Hooded Sweatshirt", price: 1999, originalPrice: 3999, image: "../images/Jeans/Snitch_April22_0024-11.png", category: "hoodies", badge: "New", rating: 4.9 },
    { id: 105, name: "Denim Jacket", price: 3499, originalPrice: 6999, image: "../images/Jackets/j9.png", category: "jackets", badge: "New", rating: 4.8 },
    { id: 106, name: "Graphic Print T-Shirt", price: 1299, originalPrice: 2599, image: "../images/Jeans/Snitch_April22_0024-11.png", category: "tshirts", badge: "New", rating: 4.5 },
    { id: 107, name: "Linen Blend Blazer", price: 4999, originalPrice: 9999, image: "../images/Shirts/s7.png", category: "blazers", badge: "New", rating: 4.9 },
    { id: 108, name: "Cargo Joggers", price: 1899, originalPrice: 3799, image: "../images/Polo/4MST2226-03_2.png", category: "jeans", badge: "New", rating: 4.7 },
    
    // From your shirts.html
    { id: 701, name: "Classic White Formal Shirt", price: 1899, originalPrice: 3799, image: "../images/Shirts/s1.png", category: "shirts", rating: 4.6 },
    { id: 702, name: "Blue Checked Casual Shirt", price: 1599, originalPrice: 3199, image: "../images/Shirts/s2.png", category: "shirts", rating: 4.5 },
    { id: 703, name: "Black Slim Fit Formal Shirt", price: 1999, originalPrice: 3999, image: "../images/Shirts/s3.png", category: "shirts", rating: 4.7 },
    { id: 704, name: "Beige Linen Casual Shirt", price: 2199, originalPrice: 4399, image: "../images/Shirts/s4.png", category: "shirts", rating: 4.8 },
    { id: 705, name: "Navy Blue Striped Shirt", price: 2099, originalPrice: 4199, image: "../images/Shirts/s5.png", category: "shirts", rating: 4.6 },
    { id: 706, name: "Light Blue Denim Shirt", price: 2299, originalPrice: 4599, image: "../images/Shirts/s6.png", category: "shirts", rating: 4.7 },
    { id: 707, name: "Red Checked Flannel Shirt", price: 1899, originalPrice: 3799, image: "../images/Shirts/s7.png", category: "shirts", rating: 4.5 },
    { id: 708, name: "White Half Sleeve Casual Shirt", price: 1399, originalPrice: 2799, image: "../images/Shirts/s8.png", category: "shirts", rating: 4.4 },
    
    // From your tshirts.html
    { id: 601, name: "Classic White Cotton T-Shirt", price: 799, originalPrice: 1599, image: "../images/Polo/3ab566c63dc5b0d037951f6f7e824b83.png", category: "tshirts", rating: 4.5 },
    { id: 602, name: "Black Oversized T-Shirt", price: 999, originalPrice: 1999, image: "../images/Polo/4MST2180-03-M22.png", category: "tshirts", rating: 4.7 },
    { id: 603, name: "Navy Blue Polo T-Shirt", price: 1299, originalPrice: 2599, image: "../images/Polo/4MST2226-03_2.png", category: "tshirts", rating: 4.6 },
    { id: 604, name: "Gray Printed T-Shirt", price: 899, originalPrice: 1799, image: "../images/Polo/4mst2343-09-m-25.png", category: "tshirts", rating: 4.4 },
    { id: 605, name: "Red Casual T-Shirt", price: 699, originalPrice: 1399, image: "../images/Polo/4MST2375-01-M24.png", category: "tshirts", rating: 4.3 },
    { id: 606, name: "Striped Long Sleeve T-Shirt", price: 1199, originalPrice: 2399, image: "../images/Polo/4MST2661-01-M.png", category: "tshirts", rating: 4.5 },
    { id: 607, name: "Green Solid T-Shirt", price: 749, originalPrice: 1499, image: "../images/Polo/4mst2908-01_1.png", category: "tshirts", rating: 4.4 },
    { id: 608, name: "Black & White Graphic Tee", price: 1099, originalPrice: 2199, image: "../images/Polo/4mst3192-02_1.png", category: "tshirts", rating: 4.8 },
    { id: 609, name: "Henley Neck T-Shirt", price: 1399, originalPrice: 2799, image: "../images/Polo/p1.png", category: "tshirts", rating: 4.6 }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    if (document.getElementById('featured-products')) {
        displayFeaturedProducts();
    }
    
    if (document.getElementById('all-products')) {
        displayAllProducts();
    }
    
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
    
    if (document.querySelector('.product-detail-container')) {
        loadProductDetail();
    }
    
    setupSearch();
    setupModal();
    
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification('Thank you for subscribing!');
            newsletterForm.reset();
        });
    }
});

function displayFeaturedProducts() {
    const productGrid = document.getElementById('featured-products');
    if (!productGrid) return;
    const featuredProducts = products.slice(0, 8);
    productGrid.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function displayAllProducts() {
    const productGrid = document.getElementById('all-products');
    if (!productGrid) return;
    productGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    // Fix image path based on current page location
    let imagePath = product.image;
    
    return `
        <div class="product-card" data-id="${product.id}">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : (discount > 0 ? `<span class="product-badge">${discount}% OFF</span>` : '')}
            <div class="product-image">
                <img src="${imagePath}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300?text=No+Image'">
                <div class="product-actions">
                    <button class="action-btn" onclick="quickView(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn" onclick="addToWishlist(${product.id})">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-rating">
                    ${getRatingStars(product.rating)}
                </div>
                <div class="product-price">
                    ₹${product.price}
                    ${product.originalPrice ? `<span style="text-decoration: line-through; color: #999; font-size: 14px; margin-left: 10px;">₹${product.originalPrice}</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function getRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star" style="color: #ffc107;"></i>';
        } else if (i === fullStars && halfStar) {
            stars += '<i class="fas fa-star-half-alt" style="color: #ffc107;"></i>';
        } else {
            stars += '<i class="far fa-star" style="color: #ffc107;"></i>';
        }
    }
    return stars;
}

window.addToCart = function(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('✓ Product added to cart!');
    
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
}

function updateCartCount() {
    const cartCounts = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCounts.forEach(count => {
        if (count) count.textContent = totalItems;
    });
}

function displayCartItems() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart" style="text-align: center; padding: 60px 20px;">
                <i class="fas fa-shopping-bag" style="font-size: 80px; color: #ddd;"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet</p>
                <a href="../index.html" class="btn-primary" style="display: inline-block; margin-top: 20px;">Continue Shopping</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * (item.quantity || 1);
        subtotal += itemTotal;
        
        // Fix image path for cart display
        let imgPath = item.image;
        
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${imgPath}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100?text=No+Image'" style="width: 100px; height: 100px; object-fit: cover;">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">₹${item.price}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity || 1}" min="1" onchange="updateQuantityInput(${item.id}, this.value)">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-total">
                    ₹${itemTotal}
                </div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})" style="cursor: pointer; color: #ff4444;"></i>
            </div>
        `;
    });
    
    cartContainer.innerHTML = cartHTML;
    
    if (cartSummary) {
        cartSummary.style.display = 'block';
        const shipping = subtotal > 999 ? 0 : 99;
        const tax = Math.round(subtotal * 0.18);
        const total = subtotal + shipping + tax;
        
        cartSummary.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-item">
                <span>Subtotal</span>
                <span>₹${subtotal}</span>
            </div>
            <div class="summary-item">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'Free' : '₹' + shipping}</span>
            </div>
            <div class="summary-item">
                <span>Tax (18% GST)</span>
                <span>₹${tax}</span>
            </div>
            <div class="summary-total">
                <span>Total</span>
                <span>₹${total}</span>
            </div>
            <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
        `;
    }
}

window.updateQuantity = function(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = (item.quantity || 1) + change;
        if (newQuantity < 1) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCartItems();
            updateCartCount();
        }
    }
}

window.updateQuantityInput = function(productId, value) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = parseInt(value) || 1;
        if (newQuantity < 1) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCartItems();
            updateCartCount();
        }
    }
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
    showNotification('Item removed from cart');
}

window.quickView = function(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.name} - ₹${product.price}`);
    }
}

window.addToWishlist = function(productId) {
    const product = products.find(p => p.id === productId);
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (!wishlist.find(item => item.id === productId)) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showNotification('❤️ Added to wishlist!');
    } else {
        showNotification('Already in wishlist!');
    }
}

window.checkout = function() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    alert('Thank you for shopping with SARDAR!\n\nThis is a demo website.\n\nTotal Amount: ₹' + total);
}

function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const titleEl = document.querySelector('.product-title');
        const priceEl = document.querySelector('.product-price-detail');
        const ratingEl = document.querySelector('.product-rating');
        const descEl = document.querySelector('.product-description');
        const mainImage = document.querySelector('.main-image');
        
        if (titleEl) titleEl.textContent = product.name;
        if (priceEl) priceEl.innerHTML = `₹${product.price}${product.originalPrice ? `<span style="text-decoration: line-through; color: #999; font-size: 18px; margin-left: 10px;">₹${product.originalPrice}</span>` : ''}`;
        if (ratingEl) ratingEl.innerHTML = getRatingStars(product.rating);
        if (descEl) descEl.textContent = product.description || 'Premium quality product from SARDAR.';
        if (mainImage) {
            mainImage.src = product.image;
            mainImage.alt = product.name;
        }
    }
}

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

function setupSearch() {
    const searchIcon = document.getElementById('search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', (e) => {
            e.preventDefault();
            const modal = document.getElementById('search-modal');
            if (modal) modal.style.display = 'block';
        });
    }
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const results = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                (product.category && product.category.toLowerCase().includes(searchTerm))
            );
            displaySearchResults(results);
        });
    }
}

function displaySearchResults(results) {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer) return;
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="padding: 20px; text-align: center;">No products found</p>';
        return;
    }
    
    resultsContainer.innerHTML = results.map(product => `
        <div class="search-result-item" style="display: flex; align-items: center; gap: 15px; padding: 10px; border-bottom: 1px solid #eee; cursor: pointer;" onclick="window.location.href='pages/product-detail.html?id=${product.id}'">
            <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover;" onerror="this.src='https://via.placeholder.com/50'">
            <div>
                <h4 style="margin: 0;">${product.name}</h4>
                <p style="margin: 5px 0 0; color: #000; font-weight: bold;">₹${product.price}</p>
            </div>
        </div>
    `).join('');
}

function setupModal() {
    const modal = document.getElementById('search-modal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (modal) modal.style.display = 'none';
        }
    });
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    .cart-item {
        display: grid;
        grid-template-columns: 100px 2fr 1fr 1fr auto;
        gap: 20px;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #eee;
    }
    @media (max-width: 768px) {
        .cart-item {
            grid-template-columns: 80px 1fr;
            gap: 10px;
        }
        .cart-item > *:nth-child(n+3) {
            grid-column: span 2;
        }
    }
    .cart-item img {
        width: 100px;
        height: 100px;
        object-fit: cover;
        border-radius: 8px;
    }
`;
document.head.appendChild(style);


// Send form data to XAMPP database
async function saveToDatabase(name, message) {
    const formData = new URLSearchParams();
    formData.append('name', name);
    formData.append('message', message);
    
    const response = await fetch('http://localhost/SARDAR/api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData
    });
    
    const result = await response.text();
    console.log(result);
}

// Example usage
saveToDatabase('Jenil', 'Hello from SARDAR!');