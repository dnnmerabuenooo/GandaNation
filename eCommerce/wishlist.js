// Wishlist functionality
let wishlist = [];

// Load wishlist from localStorage
function loadWishlist() {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
    updateWishlistIcon();
}

// Save wishlist to localStorage
function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistIcon();
}

// Update wishlist icon with count
function updateWishlistIcon() {
    const wishlistIcon = document.querySelector('.wishlist-icon');
    const wishlistCount = document.querySelector('.wishlist-count');
    
    if (wishlistIcon && wishlistCount) {
        wishlistCount.textContent = wishlist.length;
        wishlistCount.style.display = wishlist.length > 0 ? 'block' : 'none';
    }
}

// Add product to wishlist
function addToWishlist(productId) {
    const product = products[productId];
    if (!product) return;

    const existingItem = wishlist.find(item => item.id === productId);
    if (!existingItem) {
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        saveWishlist();
        
        // Show success message
        showWishlistMessage('Product added to wishlist!', 'success');
    } else {
        showWishlistMessage('Product is already in your wishlist!', 'info');
    }
}

// Remove product from wishlist
function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    
    // If we're on the wishlist page, re-render it
    if (window.location.pathname.includes('wishlist.html')) {
        renderWishlist();
    }
    
    showWishlistMessage('Product removed from wishlist!', 'success');
}

// Check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Toggle wishlist status
function toggleWishlist(productId) {
    const btn = document.getElementById(`wishlist-btn-${productId}`);
    
    if (isInWishlist(productId)) {
        removeFromWishlist(productId);
        if (btn) btn.classList.remove('active');
    } else {
        addToWishlist(productId);
        if (btn) btn.classList.add('active');
    }
}

// Show wishlist message
function showWishlistMessage(message, type = 'success') {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `wishlist-message ${type}`;
    messageEl.textContent = message;
    
    // Add to page
    document.body.appendChild(messageEl);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Render wishlist page
function renderWishlist() {
    const wishlistContainer = document.getElementById('wishlist-container');
    if (!wishlistContainer) return;

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Start adding products to your wishlist to see them here!</p>
                <a href="products.html" class="btn-shop-now">Shop Now</a>
            </div>
        `;
        return;
    }

    wishlistContainer.innerHTML = wishlist.map(item => `
        <article class="wishlist-item">
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="wishlist-item-info">
                <h3>${item.name}</h3>
                <p class="wishlist-item-price">₱${item.price.toFixed(2)}</p>
                <div class="wishlist-item-actions">
                    <button class="btn-add-to-cart" onclick="addToCart(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-remove-wishlist" onclick="removeFromWishlist(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </article>
    `).join('');
}

// Update wishlist button states
function updateWishlistButtons() {
    wishlist.forEach(item => {
        const btn = document.getElementById(`wishlist-btn-${item.id}`);
        if (btn) {
            btn.classList.add('active');
        }
    });
}

// Initialize wishlist on page load
document.addEventListener('DOMContentLoaded', function() {
    loadWishlist();
    updateWishlistButtons();
    
    // If we're on the wishlist page, render it
    if (window.location.pathname.includes('wishlist.html')) {
        renderWishlist();
    }
});
