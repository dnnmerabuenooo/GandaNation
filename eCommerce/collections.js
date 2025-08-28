// Collections Page JavaScript

// Collection data with products
const collections = {
    bt21: {
        name: "BT21 Collection",
        description: "Lightweight gel tints with juicy payoff and comfy wear. Stain that lasts.",
        products: [
            {
                id: 101,
                name: "BT21 Lip Tint – TATA (Coral Crush)",
                price: 149.50,
                image: "images/latest1.png",
                description: "Lightweight gel tint with juicy payoff and comfy wear. Stain that lasts."
            },
            {
                id: 102,
                name: "BT21 Lip Tint – TATA (Rose Petal)",
                price: 149.50,
                image: "images/latest1.png",
                description: "Lightweight gel tint with juicy payoff and comfy wear. Stain that lasts."
            },
            {
                id: 103,
                name: "BT21 Lip Tint – TATA (Berry Bliss)",
                price: 149.50,
                image: "images/latest1.png",
                description: "Lightweight gel tint with juicy payoff and comfy wear. Stain that lasts."
            }
        ]
    },
    gandoll: {
        name: "Gandoll Brow Collection",
        description: "Micro-precise tips for hair-like strokes. Smudge-proof with all-day hold.",
        products: [
            {
                id: 301,
                name: "Gandoll Brow Pencil (Deep Brown)",
                price: 199.99,
                image: "images/latest3.png",
                description: "Micro-precise tip for hair-like strokes. Smudge-proof with all-day hold."
            },
            {
                id: 302,
                name: "Gandoll Brow Pencil (Medium Brown)",
                price: 199.99,
                image: "images/latest3.png",
                description: "Micro-precise tip for hair-like strokes. Smudge-proof with all-day hold."
            },
            {
                id: 303,
                name: "Gandoll Brow Pencil (Light Brown)",
                price: 199.99,
                image: "images/latest3.png",
                description: "Micro-precise tip for hair-like strokes. Smudge-proof with all-day hold."
            }
        ]
    },
    goodvibes: {
        name: "Good Vibes Collection",
        description: "Silky powder products that blend seamlessly for a healthy, sun-kissed glow.",
        products: [
            {
                id: 201,
                name: "Good Vibes Blush (Coral Crush)",
                price: 89.99,
                image: "images/latest2.png",
                description: "Silky powder blush that blends seamlessly for a healthy, sun-kissed flush."
            },
            {
                id: 202,
                name: "Good Vibes Blush (Peach Dream)",
                price: 89.99,
                image: "images/latest2.png",
                description: "Silky powder blush that blends seamlessly for a healthy, sun-kissed flush."
            },
            {
                id: 203,
                name: "Good Vibes Blush (Pink Glow)",
                price: 89.99,
                image: "images/latest2.png",
                description: "Silky powder blush that blends seamlessly for a healthy, sun-kissed flush."
            }
        ]
    },
    'phenomenal-liquid': {
        name: "Phenomenal Liquid Collection",
        description: "Soft matte liquid lipsticks with intense color and lightweight feel.",
        products: [
            {
                id: 401,
                name: "Phenomenal Liquid Lipstick (Kering-Keri)",
                price: 72.50,
                image: "images/latest4.png",
                description: "Soft matte liquid lipstick with intense color and lightweight feel."
            },
            {
                id: 402,
                name: "Phenomenal Liquid Lipstick (Beso)",
                price: 72.50,
                image: "images/latest4.png",
                description: "Soft matte liquid lipstick with intense color and lightweight feel."
            },
            {
                id: 403,
                name: "Phenomenal Liquid Lipstick (Nude)",
                price: 72.50,
                image: "images/latest4.png",
                description: "Soft matte liquid lipstick with intense color and lightweight feel."
            }
        ]
    },
    'phenomenal-velvet': {
        name: "Phenomenal Velvet Collection",
        description: "Creamy velvet lips with matching liners for full, plush-looking lips.",
        products: [
            {
                id: 601,
                name: "Vice Velvet Lip Kit (Beso)",
                price: 259.00,
                image: "images/special-offer.png",
                description: "Creamy velvet lip with matching liner for full, plush-looking lips."
            },
            {
                id: 602,
                name: "Vice Velvet Lip Kit (Rose)",
                price: 259.00,
                image: "images/special-offer.png",
                description: "Creamy velvet lip with matching liner for full, plush-looking lips."
            },
            {
                id: 603,
                name: "Vice Velvet Lip Kit (Berry)",
                price: 259.00,
                image: "images/special-offer.png",
                description: "Creamy velvet lip with matching liner for full, plush-looking lips."
            }
        ]
    },
    'water-gel': {
        name: "Water Gel Lip & Cheek Tint",
        description: "Butter-soft water-based tints for natural, buildable color.",
        products: [
            {
                id: 501,
                name: "Endlezz Highlighter (Moonbeam)",
                price: 299.00,
                image: "images/new-arrival.png",
                description: "Butter-soft highlighter with glass-skin sheen. Buildable and blendable."
            },
            {
                id: 502,
                name: "Endlezz Highlighter (Sunset)",
                price: 299.00,
                image: "images/new-arrival.png",
                description: "Butter-soft highlighter with glass-skin sheen. Buildable and blendable."
            },
            {
                id: 503,
                name: "Endlezz Highlighter (Aurora)",
                price: 299.00,
                image: "images/new-arrival.png",
                description: "Butter-soft highlighter with glass-skin sheen. Buildable and blendable."
            }
        ]
    }
};

// DOM elements
const modal = document.getElementById('collectionModal');
const modalTitle = document.getElementById('modalTitle');
const productsGrid = document.getElementById('productsGrid');

// Show collection products
function showCollection(collectionId) {
    const collection = collections[collectionId];
    if (!collection) return;

    // Update modal title
    modalTitle.textContent = collection.name;

    // Clear existing products
    productsGrid.innerHTML = '';

    // Add products to modal
    collection.products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'modal-product-card';
    
    card.innerHTML = `
        <button class="wishlist-btn" onclick="toggleWishlist(${product.id})" id="wishlist-btn-${product.id}">
            <i class="fas fa-heart"></i>
        </button>
        <div class="modal-product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-product-info">
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <div class="modal-price-row">
                <span class="modal-price">₱${product.price.toFixed(2)}</span>
                <button class="modal-add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;

    return card;
}

// Close collection modal
function closeCollection() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore background scrolling
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeCollection();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeCollection();
    }
});

// Prevent modal from closing when clicking inside modal content
modal.querySelector('.modal-content').addEventListener('click', (event) => {
    event.stopPropagation();
});
