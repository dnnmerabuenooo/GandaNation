// Product database with images
const products = {
  // Original Products
  1: { id: 1, name: "BT21 Lip Tint – TATA", price: 149.50, image: "images/latest1.png" },
  2: { id: 2, name: "Good Vibes Blush – Coral Crush", price: 89.99, image: "images/latest2.png" },
  3: { id: 3, name: "Gandoll Brow Pencil – Deep Brown", price: 199.99, image: "images/latest3.png" },
  4: { id: 4, name: "Phenomenal Liquid Lipstick – Kering-Keri", price: 72.50, image: "images/latest4.png" },
  5: { id: 5, name: "Endlezz Highlighter – Moonbeam", price: 299.00, image: "images/new-arrival.png" },
  6: { id: 6, name: "Vice Velvet Lip Kit – Beso", price: 259.00, image: "images/special-offer.png" },
  
  // New Arrivals - Lip Tint Shades
  101: { id: 101, name: "BT21 Lip Tint – TATA (Coral Crush)", price: 149.50, image: "images/latest1.png" },
  102: { id: 102, name: "BT21 Lip Tint – TATA (Rose Petal)", price: 149.50, image: "images/latest1.png" },
  103: { id: 103, name: "BT21 Lip Tint – TATA (Berry Bliss)", price: 149.50, image: "images/latest1.png" },
  
  // New Arrivals - Blush Shades
  201: { id: 201, name: "Good Vibes Blush (Coral Crush)", price: 89.99, image: "images/latest2.png" },
  202: { id: 202, name: "Good Vibes Blush (Peach Dream)", price: 89.99, image: "images/latest2.png" },
  203: { id: 203, name: "Good Vibes Blush (Pink Glow)", price: 89.99, image: "images/latest2.png" },
  
  // New Arrivals - Brow Pencil Shades
  301: { id: 301, name: "Gandoll Brow Pencil (Deep Brown)", price: 199.99, image: "images/latest3.png" },
  302: { id: 302, name: "Gandoll Brow Pencil (Medium Brown)", price: 199.99, image: "images/latest3.png" },
  303: { id: 303, name: "Gandoll Brow Pencil (Light Brown)", price: 199.99, image: "images/latest3.png" },
  
  // New Arrivals - Liquid Lipstick Shades
  401: { id: 401, name: "Phenomenal Liquid Lipstick (Kering-Keri)", price: 72.50, image: "images/latest4.png" },
  402: { id: 402, name: "Phenomenal Liquid Lipstick (Beso)", price: 72.50, image: "images/latest4.png" },
  403: { id: 403, name: "Phenomenal Liquid Lipstick (Nude)", price: 72.50, image: "images/latest4.png" },
  
  // New Arrivals - Highlighter Shades
  501: { id: 501, name: "Endlezz Highlighter (Moonbeam)", price: 299.00, image: "images/new-arrival.png" },
  502: { id: 502, name: "Endlezz Highlighter (Sunset)", price: 299.00, image: "images/new-arrival.png" },
  503: { id: 503, name: "Endlezz Highlighter (Aurora)", price: 299.00, image: "images/new-arrival.png" },
  
  // New Arrivals - Lip Kit Shades
  601: { id: 601, name: "Vice Velvet Lip Kit (Beso)", price: 259.00, image: "images/special-offer.png" },
  602: { id: 602, name: "Vice Velvet Lip Kit (Rose)", price: 259.00, image: "images/special-offer.png" },
  603: { id: 603, name: "Vice Velvet Lip Kit (Berry)", price: 259.00, image: "images/special-offer.png" }
};

let cart = [
  { id: 1, name: "BT21 Lip Tint – TATA", price: 149.50, quantity: 1, image: "images/latest1.png" },
  { id: 2, name: "Good Vibes Blush – Coral Crush", price: 89.99, quantity: 2, image: "images/latest2.png" }
];

const cartTableBody = document.getElementById("cart-table-body");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");
const shippingEl = document.getElementById("shipping");
const checkoutBtn = document.getElementById("checkout-btn");

const shippingFee = 50;

function renderCart() {
  cartTableBody.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item) => {
    let itemSubtotal = item.price * item.quantity;
    subtotal += itemSubtotal;

    let row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <div class="product-info">
          <img src="${item.image}" alt="${item.name}" class="product-image">
          <span class="product-name">${item.name}</span>
        </div>
      </td>
      <td>₱${item.price.toFixed(2)}</td>
      <td>
        <div class="cart-actions">
          <button class="minus-btn" data-id="${item.id}">-</button>
          <span>${item.quantity}</span>
          <button class="plus-btn" data-id="${item.id}">+</button>
        </div>
      </td>
      <td>₱${itemSubtotal.toFixed(2)}</td>
      <td><button class="delete-btn" data-id="${item.id}">Delete</button></td>
    `;
    cartTableBody.appendChild(row);
  });

  subtotalEl.textContent = `₱${subtotal.toFixed(2)}`;
  totalEl.textContent = `₱${(subtotal + shippingFee).toFixed(2)}`;

  addEventListeners();
}

function addEventListeners() {
  document.querySelectorAll(".plus-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      const item = cart.find((i) => i.id === id);
      item.quantity++;
      renderCart();
    });
  });

  document.querySelectorAll(".minus-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      const item = cart.find((i) => i.id === id);
      if (item.quantity > 1) item.quantity--;
      renderCart();
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      cart = cart.filter((i) => i.id !== id);
      renderCart();
    });
  });
}

// Function to add product to cart (can be called from products page)
function addToCart(productId) {
  const product = products[productId];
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
  
  // Save to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

// Load cart from localStorage on page load
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  renderCart();
}

checkoutBtn.addEventListener("click", () => {
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  alert(`Checkout successful!\nPayment Method: ${paymentMethod}`);
  
  // Clear cart after checkout
  cart = [];
  localStorage.removeItem('cart');
  renderCart();
});

// Initialize cart on page load
loadCart();
